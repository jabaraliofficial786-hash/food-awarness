const express = require("express");
const router = express.Router();
const { getContentBySlug, getAllContent, updateContent } = require("../controllers/contentController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Public: the 4 educational pages (food-safety, nutrition-guide, label-reading, food-waste)
router.get("/", getAllContent);
router.get("/:slug", getContentBySlug);

// Admin only: edit page content
router.put("/:slug", authMiddleware, roleMiddleware("admin"), updateContent);

module.exports = router;
