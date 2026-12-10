const mongoose = require("mongoose");

// Powers the 4 educational topic pages: food-safety, nutrition-guide,
// label-reading, food-waste. Each page is made of ordered sections.
const sectionSchema = new mongoose.Schema(
  {
    heading: { type: String, required: true },
    body: { type: String, required: true },
    image: { type: String, default: "" },
  },
  { _id: false }
);

const contentSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      enum: ["food-safety", "nutrition-guide", "label-reading", "food-waste"],
    },
    title: { type: String, required: true },
    heroImage: { type: String, default: "" },
    intro: { type: String, default: "" },
    sections: [sectionSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Content", contentSchema);
