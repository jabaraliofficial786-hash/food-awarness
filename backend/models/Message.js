const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    receiverId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    consultationId: { type: mongoose.Schema.Types.ObjectId, ref: "Consultation", required: true },
    message: { type: String, required: true },
    messageType: { type: String, enum: ["text"], default: "text" },
    isRead: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Message", messageSchema);
