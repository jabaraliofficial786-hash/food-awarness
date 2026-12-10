const Recommendation = require("../models/Recommendation");
const { getAccessibleConsultation } = require("../utils/consultationAccess");

// This is a food-AWARENESS platform: block wording that sounds like diagnosis, treatment
// or guaranteed health claims.
const UNSAFE = /\b(cure[sd]?|curing|diagnos\w*|prescri\w*|guarantee[sd]?|miracle|insulin|dosage|antibiotics?|chemotherapy|stop taking)\b/i;

const MAX_ITEMS = 20;
const MAX_ITEM_LENGTH = 120;
const MAX_NOTES = 1000;

const toList = (value) => {
  const arr = Array.isArray(value) ? value : String(value || "").split("\n");
  return arr.map((s) => String(s).trim()).filter(Boolean);
};

// POST /api/recommendations  (adviser assigned to the consultation, or admin)
// One recommendation per consultation: saving again simply updates it.
const saveRecommendation = async (req, res, next) => {
  try {
    const consultation = await getAccessibleConsultation(req.body.consultationId, req.user);
    if (!consultation) return res.status(403).json({ message: "403 Unauthorized: not your consultation" });

    const recommendedFoods = toList(req.body.recommendedFoods);
    const foodsToLimit = toList(req.body.foodsToLimit);
    const healthyAlternatives = toList(req.body.healthyAlternatives);
    const notes = String(req.body.notes || "").trim();

    if (!recommendedFoods.length && !foodsToLimit.length && !healthyAlternatives.length && !notes) {
      return res.status(400).json({ message: "Add at least one recommendation or note" });
    }
    const lists = [recommendedFoods, foodsToLimit, healthyAlternatives];
    if (lists.some((l) => l.length > MAX_ITEMS || l.some((i) => i.length > MAX_ITEM_LENGTH))) {
      return res.status(400).json({ message: `Keep each list to ${MAX_ITEMS} short items (max ${MAX_ITEM_LENGTH} characters each)` });
    }
    if (notes.length > MAX_NOTES) {
      return res.status(400).json({ message: `Notes are too long (max ${MAX_NOTES} characters)` });
    }

    const found = [...recommendedFoods, ...foodsToLimit, ...healthyAlternatives, notes].join("\n").match(UNSAFE);
    if (found) {
      return res.status(400).json({
        message: `Please remove "${found[0]}". This platform gives general food-awareness information only - no diagnosis, treatment or guaranteed health claims.`,
      });
    }

    const recommendation = await Recommendation.findOneAndUpdate(
      { consultationId: consultation._id },
      {
        consultationId: consultation._id,
        userId: consultation.userId,
        adviserId: req.user._id,
        recommendedFoods, foodsToLimit, healthyAlternatives, notes,
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    // first recommendation = the adviser has started working on this consultation
    if (consultation.status === "Assigned") {
      consultation.status = "In Progress";
      await consultation.save();
    }

    res.status(201).json(recommendation);
  } catch (err) {
    next(err);
  }
};

// GET /api/recommendations/consultation/:consultationId  (owner, assigned adviser, admin) -> object or null
const getRecommendation = async (req, res, next) => {
  try {
    const consultation = await getAccessibleConsultation(req.params.consultationId, req.user);
    if (!consultation) return res.status(403).json({ message: "403 Unauthorized" });

    const recommendation = await Recommendation.findOne({ consultationId: consultation._id });
    res.json(recommendation);
  } catch (err) {
    next(err);
  }
};

module.exports = { saveRecommendation, getRecommendation };
