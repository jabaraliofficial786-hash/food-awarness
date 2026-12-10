const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: [
        "Fruits",
        "Vegetables",
        "Grains",
        "Protein",
        "Dairy",
        "Nuts & Seeds",
        "Beverages",
        "Healthy Snacks",
        "Foods to Limit",
      ],
      required: true,
    },
    image: { type: String, default: "" },
    description: { type: String, default: "" },
    benefits: { type: String, default: "" },
    nutrients: { type: String, default: "" },
    servingInformation: { type: String, default: "" },
    foodsToLimitNote: { type: String, default: "" },
    healthyAlternatives: { type: String, default: "" },
    safetyNotes: { type: String, default: "" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Food", foodSchema);
