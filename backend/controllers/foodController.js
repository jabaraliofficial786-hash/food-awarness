const Food = require("../models/Food");

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// GET /api/foods?search=&category=&page=&limit=
const getFoods = async (req, res, next) => {
  try {
    const { search = "", category = "", page = 1, limit = 12 } = req.query;
    const query = {};
    if (typeof search === "string" && search.trim()) {
      query.name = { $regex: escapeRegex(search.trim()), $options: "i" };
    }
    if (typeof category === "string" && category) query.category = category;

    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Food.find(query).sort({ name: 1 }).skip(skip).limit(Number(limit)),
      Food.countDocuments(query),
    ]);

    res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    next(err);
  }
};

// GET /api/foods/:id
const getFoodById = async (req, res, next) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: "Food item not found" });
    res.json(food);
  } catch (err) {
    next(err);
  }
};

// POST /api/foods  (admin only)
const createFood = async (req, res, next) => {
  try {
    const image = req.file ? `/uploads/foods/${req.file.filename}` : req.body.image || "";
    const food = await Food.create({ ...req.body, image, createdBy: req.user._id });
    res.status(201).json(food);
  } catch (err) {
    next(err);
  }
};

// PUT /api/foods/:id  (admin only)
const updateFood = async (req, res, next) => {
  try {
    const update = { ...req.body };
    if (req.file) update.image = `/uploads/foods/${req.file.filename}`;
    const food = await Food.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!food) return res.status(404).json({ message: "Food item not found" });
    res.json(food);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/foods/:id  (admin only)
const deleteFood = async (req, res, next) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);
    if (!food) return res.status(404).json({ message: "Food item not found" });
    res.json({ message: "Food deleted successfully" });
  } catch (err) {
    next(err);
  }
};

module.exports = { getFoods, getFoodById, createFood, updateFood, deleteFood };
