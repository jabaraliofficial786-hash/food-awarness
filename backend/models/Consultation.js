const mongoose = require("mongoose");

const consultationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    age: Number,
    gender: String,
    location: String,
    foodPreference: { type: String, enum: ["Vegetarian", "Non-Vegetarian", "Vegan", "Other"] },
    breakfast: String,
    lunch: String,
    dinner: String,
    snacks: String,
    foodDifficulties: String,
    allergies: String,
    foodsAvoided: String,
    consultationRequirement: String,
    additionalInformation: String,
    assignedAdviser: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    assignedAt: { type: Date, default: null },
    status: {
      type: String,
      enum: ["Pending", "Under Review", "Assigned", "In Progress", "Completed", "Rejected"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Consultation", consultationSchema);
