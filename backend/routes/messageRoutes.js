const express = require("express");
const router = express.Router();
const {
  getMessages, postMessage, getUnread, markConsultationRead, markRead,
} = require("../controllers/messageController");
const authMiddleware = require("../middleware/authMiddleware");

// NOTE: order matters - fixed paths must come before "/:consultationId"
router.get("/unread", authMiddleware, getUnread);
router.put("/consultation/:consultationId/read", authMiddleware, markConsultationRead);
router.get("/:consultationId", authMiddleware, getMessages);
router.post("/", authMiddleware, postMessage);
router.put("/:id/read", authMiddleware, markRead);

module.exports = router;
