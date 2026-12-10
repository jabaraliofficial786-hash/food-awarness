const express = require("express");
const router = express.Router();
const { getFoods, getFoodById, createFood, updateFood, deleteFood } = require("../controllers/foodController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Public: browse & search foods, no login required
router.get("/", getFoods);
router.get("/:id", getFoodById);

// Admin only: manage food items
router.post("/", authMiddleware, roleMiddleware("admin"), upload.single("image"), createFood);
router.put("/:id", authMiddleware, roleMiddleware("admin"), upload.single("image"), updateFood);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteFood);

module.exports = router;
