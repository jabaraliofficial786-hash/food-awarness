const express = require("express");
const router = express.Router();
const {
  createConsultation, getMyConsultation, getConsultations,
  getConsultationById, updateConsultation, assignAdviser,
} = require("../controllers/consultationController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post("/", authMiddleware, roleMiddleware("user"), createConsultation);
router.get("/my", authMiddleware, roleMiddleware("user"), getMyConsultation);
router.get("/", authMiddleware, roleMiddleware("admin", "adviser"), getConsultations);
router.get("/:id", authMiddleware, getConsultationById);
router.put("/:id", authMiddleware, roleMiddleware("admin", "adviser"), updateConsultation);
router.put("/:id/assign-adviser", authMiddleware, roleMiddleware("admin"), assignAdviser);

module.exports = router;
