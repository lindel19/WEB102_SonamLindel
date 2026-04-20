import express from "express";
import {
  getUsers,
  getUserProfile,
  followUser,
} from "../controllers/userController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getUsers);
router.get("/:id", getUserProfile);
router.post("/:id/follow", authMiddleware, followUser);

export default router;