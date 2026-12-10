const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Message = require("../models/Message");
const { getAccessibleConsultation } = require("../utils/consultationAccess");
const { JWT_SECRET } = require("../config/env");

const consultationRoom = (id) => `consultation:${id}`;
const userRoom = (id) => `user:${id}`;

// Saves a chat message and pushes it live. Used by both the socket event and the REST fallback.
// The sender comes from the verified login, and the receiver is worked out from the
// consultation itself - the client can never pick who it is "sending as" or "sending to".
const sendChatMessage = async (io, consultation, sender, text) => {
  const clean = String(text || "").trim();
  if (!clean) throw new Error("Message cannot be empty");
  if (clean.length > 1000) throw new Error("Message is too long (max 1000 characters)");

  let receiverId = null;
  if (sender.role === "user") receiverId = consultation.assignedAdviser;
  if (sender.role === "adviser") receiverId = consultation.userId;
  if (!receiverId) throw new Error("Chat is not available yet - no adviser assigned");

  const saved = await Message.create({
    consultationId: consultation._id,
    senderId: sender._id,
    receiverId,
    message: clean,
  });

  io.to(consultationRoom(consultation._id)).emit("receiveMessage", saved);
  io.to(userRoom(receiverId)).emit("newMessageNotification", {
    consultationId: String(consultation._id),
    messageId: String(saved._id),
    senderName: sender.name,
  });
  return saved;
};

const initChatSocket = (io) => {
  // Every socket must present a valid JWT (sent by the frontend as auth.token)
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth && socket.handshake.auth.token;
      if (!token) return next(new Error("Not authorized"));
      const decoded = jwt.verify(token, JWT_SECRET);
      const user = await User.findById(decoded.userId).select("-password");
      if (!user) return next(new Error("Not authorized"));
      socket.user = user;
      next();
    } catch (err) {
      next(new Error("Not authorized"));
    }
  });

  io.on("connection", (socket) => {
    // personal room -> unread-message notifications
    socket.join(userRoom(socket.user._id));

    // only the owner, the assigned adviser or an admin may join a consultation room
    socket.on("joinRoom", async (consultationId, ack) => {
      try {
        const consultation = await getAccessibleConsultation(consultationId, socket.user);
        if (!consultation) return typeof ack === "function" && ack({ ok: false });
        socket.join(consultationRoom(consultation._id));
        if (typeof ack === "function") ack({ ok: true });
      } catch (err) {
        if (typeof ack === "function") ack({ ok: false });
      }
    });

    socket.on("sendMessage", async (data, ack) => {
      try {
        const consultation = await getAccessibleConsultation(data && data.consultationId, socket.user);
        if (!consultation) throw new Error("You are not part of this conversation");
        await sendChatMessage(io, consultation, socket.user, data.message);
        if (typeof ack === "function") ack({ ok: true });
      } catch (err) {
        if (typeof ack === "function") ack({ ok: false, error: err.message });
      }
    });
  });
};

module.exports = { initChatSocket, sendChatMessage };
