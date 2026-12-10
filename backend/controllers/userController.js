const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Consultation = require("../models/Consultation");
const Message = require("../models/Message");
const Recommendation = require("../models/Recommendation");

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const ADVISER_FIELDS = ["qualification", "specialization", "experience", "bio", "availability"];

const withId = (userDoc) => {
  const obj = userDoc.toObject();
  obj.id = obj._id;
  return obj;
};

// GET /api/users  (admin) ?role=&search=&page=&limit=
const getUsers = async (req, res, next) => {
  try {
    const { role = "", search = "", page = 1, limit = 10 } = req.query;
    const query = {};
    if (typeof role === "string" && role) query.role = role;
    if (typeof search === "string" && search.trim()) {
      const rx = new RegExp(escapeRegex(search.trim()), "i");
      query.$or = [{ name: rx }, { email: rx }];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      User.find(query).select("-password").sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      User.countDocuments(query),
    ]);
    res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    next(err);
  }
};

// GET /api/users/:id  (admin, or the user themselves)
const getUserById = async (req, res, next) => {
  try {
    if (req.user.role !== "admin" && String(req.user._id) !== req.params.id) {
      return res.status(403).json({ message: "403 Unauthorized" });
    }
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    next(err);
  }
};

// POST /api/users  (admin only) - create adviser/admin accounts
const createUser = async (req, res, next) => {
  try {
    const { name, email, phone, password, role = "adviser", qualification, specialization, experience, bio } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }
    if (!["adviser", "admin"].includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(400).json({ message: "An account with this email already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name, email, phone, password: hashed, role,
      qualification, specialization, experience, bio,
    });
    res.status(201).json(withId(await User.findById(user._id).select("-password")));
  } catch (err) {
    next(err);
  }
};

// PUT /api/users/:id  (admin, or the user editing their own profile)
// Role can never be changed here. Admin may also reset someone's password.
const updateUser = async (req, res, next) => {
  try {
    const isAdmin = req.user.role === "admin";
    const isSelf = String(req.user._id) === req.params.id;
    if (!isAdmin && !isSelf) return res.status(403).json({ message: "403 Unauthorized" });

    const target = await User.findById(req.params.id);
    if (!target) return res.status(404).json({ message: "User not found" });

    const update = {};
    if (req.body.name !== undefined) {
      const name = String(req.body.name).trim();
      if (!name) return res.status(400).json({ message: "Name is required" });
      update.name = name;
    }
    if (req.body.phone !== undefined) update.phone = String(req.body.phone).trim();
    if (req.body.email !== undefined) {
      const email = String(req.body.email).trim().toLowerCase();
      if (!email) return res.status(400).json({ message: "Email is required" });
      const clash = await User.findOne({ email, _id: { $ne: target._id } });
      if (clash) return res.status(400).json({ message: "An account with this email already exists" });
      update.email = email;
    }
    if (target.role === "adviser") {
      ADVISER_FIELDS.forEach((f) => {
        if (req.body[f] !== undefined) update[f] = req.body[f];
      });
    }
    if (isAdmin && req.body.password) {
      if (req.body.password.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters" });
      }
      update.password = await bcrypt.hash(req.body.password, 10);
    }

    const user = await User.findByIdAndUpdate(target._id, update, { new: true, runValidators: true }).select("-password");
    res.json(withId(user));
  } catch (err) {
    next(err);
  }
};

// DELETE /api/users/:id  (admin only)
const deleteUser = async (req, res, next) => {
  try {
    if (String(req.user._id) === req.params.id) {
      return res.status(400).json({ message: "You can't delete your own account" });
    }
    const target = await User.findById(req.params.id);
    if (!target) return res.status(404).json({ message: "User not found" });
    if (target.role === "admin") {
      return res.status(400).json({ message: "Admin accounts can't be deleted from here" });
    }

    if (target.role === "user") {
      // remove everything that belongs to this user
      const mine = await Consultation.find({ userId: target._id }).select("_id");
      const ids = mine.map((c) => c._id);
      await Message.deleteMany({ consultationId: { $in: ids } });
      await Recommendation.deleteMany({ consultationId: { $in: ids } });
      await Consultation.deleteMany({ userId: target._id });
    } else if (target.role === "adviser") {
      // un-assign this adviser; open consultations go back to Pending for the admin
      await Consultation.updateMany(
        { assignedAdviser: target._id, status: { $nin: ["Completed", "Rejected"] } },
        { assignedAdviser: null, assignedAt: null, status: "Pending" }
      );
      await Consultation.updateMany({ assignedAdviser: target._id }, { assignedAdviser: null });
    }

    await User.findByIdAndDelete(target._id);
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    next(err);
  }
};

// GET /api/users/advisers/list  (admin only) - advisers for the assignment dropdown
const getAdvisers = async (req, res, next) => {
  try {
    const advisers = await User.find({ role: "adviser" }).select("-password");
    res.json(advisers);
  } catch (err) {
    next(err);
  }
};

module.exports = { getUsers, getUserById, createUser, updateUser, deleteUser, getAdvisers };
