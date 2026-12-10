const mongoose = require("mongoose");

// One recommendation per consultation - the adviser can save/update it any time.
const recommendationSchema = new mongoose.Schema(
  {
    consultationId: { type: mongoose.Schema.Types.ObjectId, ref: "Consultation", required: true, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    adviserId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    recommendedFoods: [String],
    foodsToLimit: [String],
    healthyAlternatives: [String],
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Recommendation", recommendationSchema);
