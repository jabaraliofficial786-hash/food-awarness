const express = require("express");
const cors = require("cors");
const path = require("path");
const http = require("http");
const { Server } = require("socket.io");

const { PORT, CLIENT_URL } = require("./config/env");
const connectDB = require("./config/db");
const { ensureSeedData } = require("./seed/seedData");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const { initChatSocket } = require("./socket/chatSocket");

const authRoutes = require("./routes/authRoutes");
const foodRoutes = require("./routes/foodRoutes");
const contentRoutes = require("./routes/contentRoutes");
const userRoutes = require("./routes/userRoutes");
const consultationRoutes = require("./routes/consultationRoutes");
const messageRoutes = require("./routes/messageRoutes");
const recommendationRoutes = require("./routes/recommendationRoutes");

const app = express();
const allowedOrigins = new Set([
  CLIENT_URL,
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:4173",
  "http://127.0.0.1:4173",
]);

const corsOrigin = (origin, callback) => {
  if (!origin || allowedOrigins.has(origin) || /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) {
    return callback(null, true);
  }
  return callback(new Error("CORS origin not allowed"));
};

app.use(cors({ origin: corsOrigin }));
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/foods", foodRoutes);
app.use("/api/content", contentRoutes);
app.use("/api/users", userRoutes);
app.use("/api/consultations", consultationRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/recommendations", recommendationRoutes);

app.use(notFound);
app.use(errorHandler);

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: corsOrigin } });
app.set("io", io); // lets REST controllers push live events too

// Real-time chat + unread notifications (JWT-protected, see socket/chatSocket.js)
initChatSocket(io);

const start = async () => {
  await connectDB();
  await ensureSeedData();
  server.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
};

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
