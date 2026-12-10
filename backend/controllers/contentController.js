const Content = require("../models/Content");

// GET /api/content/:slug  -> food-safety | nutrition-guide | label-reading | food-waste
const getContentBySlug = async (req, res, next) => {
  try {
    const content = await Content.findOne({ slug: req.params.slug });
    if (!content) return res.status(404).json({ message: "Content page not found" });
    res.json(content);
  } catch (err) {
    next(err);
  }
};

// GET /api/content  -> list all (used by admin settings, nav, etc.)
const getAllContent = async (req, res, next) => {
  try {
    const items = await Content.find().select("slug title heroImage");
    res.json(items);
  } catch (err) {
    next(err);
  }
};

// PUT /api/content/:slug  (admin only)
const updateContent = async (req, res, next) => {
  try {
    const content = await Content.findOneAndUpdate(
      { slug: req.params.slug },
      req.body,
      { new: true, upsert: true }
    );
    res.json(content);
  } catch (err) {
    next(err);
  }
};

module.exports = { getContentBySlug, getAllContent, updateContent };
