const mongoose = require("mongoose");
const connectDB = require("../config/db");
const { foods, contentPages, ensureSeedData } = require("./seedData");

const run = async () => {
  await connectDB();
  await ensureSeedData({ reset: true });

  console.log("Seed complete!");
  console.log("--------------------------------------------------");
  console.log(`Foods seeded: ${foods.length}`);
  console.log(`Content pages seeded: ${contentPages.length} (8 sections each)`);
  console.log("--------------------------------------------------");
  console.log("DEMO LOGIN CREDENTIALS (development only):");
  console.log("Admin   -> admin@foodawareness.com / Admin@123");
  console.log("Adviser -> priya.adviser@foodawareness.com / Adviser@123");
  console.log("Adviser -> arun.adviser@foodawareness.com / Adviser@123");
  console.log("User    -> user@foodawareness.com / User@123");
  console.log("IMPORTANT: these are demo credentials. Change them before deploying to production.");
  console.log("--------------------------------------------------");

  await mongoose.connection.close();
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
