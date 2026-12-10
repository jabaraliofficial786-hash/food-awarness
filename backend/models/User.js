const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "adviser", "admin"], default: "user" },
    profileImage: { type: String, default: "" },

    // Adviser-only profile fields (present when role === 'adviser')
    qualification: { type: String, default: "" },
    specialization: { type: String, default: "" },
    experience: { type: String, default: "" },
    bio: { type: String, default: "" },
    availability: { type: String, enum: ["available", "busy", "unavailable"], default: "available" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
