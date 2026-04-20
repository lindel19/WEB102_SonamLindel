import express from "express";
import {
  getVideos,
  likeVideo,
  uploadVideo,
  getFollowingVideos,
  addComment,
} from "../controllers/videoController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getVideos);
router.get("/following", authMiddleware, getFollowingVideos);
router.post("/:id/like", authMiddleware, likeVideo);
router.post("/:id/comments", authMiddleware, addComment);
router.post("/upload", authMiddleware, uploadVideo);

export default router;