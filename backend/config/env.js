require("dotenv").config();

const PORT = Number(process.env.PORT) || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/food-awareness";
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

let JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET || JWT_SECRET === "change_this_to_a_long_random_secret") {
  if (!JWT_SECRET) {
    console.warn("Warning: JWT_SECRET not set in .env; using local development fallback secret.");
  }
  JWT_SECRET = JWT_SECRET || "food-awareness-local-dev-secret-change-in-production";
}

module.exports = { PORT, MONGO_URI, JWT_SECRET, CLIENT_URL };
