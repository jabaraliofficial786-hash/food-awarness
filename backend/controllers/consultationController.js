const Consultation = require("../models/Consultation");
const User = require("../models/User");
const { getAccessibleConsultation } = require("../utils/consultationAccess");

const FORM_FIELDS = [
  "age", "gender", "location", "foodPreference", "breakfast", "lunch", "dinner", "snacks",
  "foodDifficulties", "allergies", "foodsAvoided", "consultationRequirement", "additionalInformation",
];
const STATUSES = ["Pending", "Under Review", "Assigned", "In Progress", "Completed", "Rejected"];
const ADVISER_STATUSES = ["In Progress", "Completed"];

const populateFull = (c) =>
  c.populate([
    { path: "userId", select: "name email phone" },
    { path: "assignedAdviser", select: "name specialization experience profileImage" },
  ]);

// POST /api/consultations  (logged-in user)
const createConsultation = async (req, res, next) => {
  try {
    // only whitelisted form fields - status / assignedAdviser can never be set by the user
    const data = {};
    FORM_FIELDS.forEach((f) => {
      if (req.body[f] !== undefined) data[f] = typeof req.body[f] === "string" ? req.body[f].trim() : req.body[f];
    });

    if (!data.age || !data.gender || !data.foodPreference || !data.consultationRequirement) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }
    data.age = Number(data.age);
    if (!Number.isFinite(data.age) || data.age < 1 || data.age > 120) {
      return res.status(400).json({ message: "Please enter a valid age" });
    }

    const active = await Consultation.findOne({
      userId: req.user._id,
      status: { $nin: ["Completed", "Rejected"] },
    });
    if (active) {
      return res.status(400).json({ message: "You already have an active consultation request" });
    }

    const consultation = await Consultation.create({ ...data, userId: req.user._id });
    res.status(201).json(consultation);
  } catch (err) {
    next(err);
  }
};

// GET /api/consultations/my  (logged-in user's own request)
const getMyConsultation = async (req, res, next) => {
  try {
    const consultation = await Consultation.findOne({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .populate("assignedAdviser", "name specialization experience profileImage");
    res.json(consultation);
  } catch (err) {
    next(err);
  }
};

// GET /api/consultations  (admin: all, adviser: only their assigned users)
const getConsultations = async (req, res, next) => {
  try {
    const { status = "", page = 1, limit = 10 } = req.query;
    const query = {};
    if (typeof status === "string" && status) query.status = status;
    if (req.user.role === "adviser") query.assignedAdviser = req.user._id;

    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Consultation.find(query)
        .populate("userId", "name email phone")
        .populate("assignedAdviser", "name specialization")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      Consultation.countDocuments(query),
    ]);
    res.json({ items, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    next(err);
  }
};

// GET /api/consultations/:id  (owner, assigned adviser, or admin only)
const getConsultationById = async (req, res, next) => {
  try {
    const consultation = await getAccessibleConsultation(req.params.id, req.user);
    if (!consultation) return res.status(404).json({ message: "Consultation not found" });
    await populateFull(consultation);
    res.json(consultation);
  } catch (err) {
    next(err);
  }
};

// PUT /api/consultations/:id  -> change status only
// admin: any status; adviser: only their own consultations, In Progress / Completed
const updateConsultation = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!STATUSES.includes(status)) return res.status(400).json({ message: "Invalid status" });

    const consultation = await getAccessibleConsultation(req.params.id, req.user);
    if (!consultation) return res.status(404).json({ message: "Consultation not found" });

    if (req.user.role === "adviser" && !ADVISER_STATUSES.includes(status)) {
      return res.status(403).json({ message: "Advisers can only set In Progress or Completed" });
    }
    if (["Assigned", "In Progress"].includes(status) && !consultation.assignedAdviser) {
      return res.status(400).json({ message: "Assign an adviser first" });
    }

    consultation.status = status;
    await consultation.save();
    await populateFull(consultation);
    res.json(consultation);
  } catch (err) {
    next(err);
  }
};

// PUT /api/consultations/:id/assign-adviser  (admin only)
const assignAdviser = async (req, res, next) => {
  try {
    const adviser = await User.findOne({ _id: req.body.adviserId, role: "adviser" });
    if (!adviser) return res.status(400).json({ message: "Adviser not found" });

    const consultation = await Consultation.findById(req.params.id);
    if (!consultation) return res.status(404).json({ message: "Consultation not found" });

    consultation.assignedAdviser = adviser._id;
    consultation.assignedAt = new Date();
    if (!["In Progress", "Completed"].includes(consultation.status)) consultation.status = "Assigned";
    await consultation.save();
    await populateFull(consultation);
    res.json(consultation);
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createConsultation,
  getMyConsultation,
  getConsultations,
  getConsultationById,
  updateConsultation,
  assignAdviser,
};
