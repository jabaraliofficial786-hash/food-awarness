const Message = require("../models/Message");
const { getAccessibleConsultation } = require("../utils/consultationAccess");
const { sendChatMessage } = require("../socket/chatSocket");

// GET /api/messages/:consultationId
const getMessages = async (req, res, next) => {
  try {
    const consultation = await getAccessibleConsultation(req.params.consultationId, req.user);
    if (!consultation) return res.status(403).json({ message: "403 Unauthorized: not part of this conversation" });

    const messages = await Message.find({ consultationId: consultation._id }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    next(err);
  }
};

// POST /api/messages  (REST fallback - the app normally sends through Socket.IO)
const postMessage = async (req, res, next) => {
  try {
    const consultation = await getAccessibleConsultation(req.body.consultationId, req.user);
    if (!consultation) return res.status(403).json({ message: "403 Unauthorized: not part of this conversation" });

    const saved = await sendChatMessage(req.app.get("io"), consultation, req.user, req.body.message);
    res.status(201).json(saved);
  } catch (err) {
    err.statusCode = err.statusCode || 400;
    next(err);
  }
};

// GET /api/messages/unread  -> { total, byConsultation: { <consultationId>: count } }
const getUnread = async (req, res, next) => {
  try {
    const rows = await Message.aggregate([
      { $match: { receiverId: req.user._id, isRead: false } },
      { $group: { _id: "$consultationId", count: { $sum: 1 } } },
    ]);
    const byConsultation = {};
    let total = 0;
    rows.forEach((r) => {
      byConsultation[String(r._id)] = r.count;
      total += r.count;
    });
    res.json({ total, byConsultation });
  } catch (err) {
    next(err);
  }
};

// PUT /api/messages/consultation/:consultationId/read  -> mark everything sent to me as read
const markConsultationRead = async (req, res, next) => {
  try {
    const consultation = await getAccessibleConsultation(req.params.consultationId, req.user);
    if (!consultation) return res.status(403).json({ message: "403 Unauthorized: not part of this conversation" });

    const result = await Message.updateMany(
      { consultationId: consultation._id, receiverId: req.user._id, isRead: false },
      { isRead: true }
    );
    res.json({ updated: result.modifiedCount });
  } catch (err) {
    next(err);
  }
};

// PUT /api/messages/:id/read  (single message - only its receiver can mark it)
const markRead = async (req, res, next) => {
  try {
    const updated = await Message.findOneAndUpdate(
      { _id: req.params.id, receiverId: req.user._id },
      { isRead: true },
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Message not found" });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

module.exports = { getMessages, postMessage, getUnread, markConsultationRead, markRead };
