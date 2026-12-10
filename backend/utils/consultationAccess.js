const mongoose = require("mongoose");
const Consultation = require("../models/Consultation");

// Returns the consultation only if this user is allowed to see it:
// the owner (user), the assigned adviser, or an admin. Otherwise null.
const getAccessibleConsultation = async (consultationId, user) => {
  if (!mongoose.isValidObjectId(consultationId)) return null;
  const c = await Consultation.findById(consultationId);
  if (!c) return null;
  if (user.role === "admin") return c;
  if (user.role === "user" && String(c.userId) === String(user._id)) return c;
  if (user.role === "adviser" && c.assignedAdviser && String(c.assignedAdviser) === String(user._id)) return c;
  return null;
};

module.exports = { getAccessibleConsultation };
