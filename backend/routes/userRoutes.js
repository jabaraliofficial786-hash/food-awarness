const express = require("express");
const router = express.Router();
const {
  getUsers, getUserById, createUser, updateUser, deleteUser, getAdvisers,
} = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get("/advisers/list", authMiddleware, roleMiddleware("admin"), getAdvisers);

router.get("/", authMiddleware, roleMiddleware("admin"), getUsers);
router.post("/", authMiddleware, roleMiddleware("admin"), createUser);
router.get("/:id", authMiddleware, getUserById);
router.put("/:id", authMiddleware, updateUser);
router.delete("/:id", authMiddleware, roleMiddleware("admin"), deleteUser);

module.exports = router;
