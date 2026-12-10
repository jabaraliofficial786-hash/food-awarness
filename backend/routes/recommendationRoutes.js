const express = require("express");
const router = express.Router();
const { saveRecommendation, getRecommendation } = require("../controllers/recommendationController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.post("/", authMiddleware, roleMiddleware("adviser", "admin"), saveRecommendation);
router.get("/consultation/:consultationId", authMiddleware, getRecommendation);

module.exports = router;
