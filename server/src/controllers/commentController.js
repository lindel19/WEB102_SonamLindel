const prisma = require("../lib/prisma");

// GET all comments
const getAllComments = async (req, res) => {
  try {
    const comments = await prisma.comment.findMany({
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
        video: true,
      },
      orderBy: {
        id: "desc",
      },
    });

    res.status(200).json(comments);
  } catch (error) {
    console.error("getAllComments error:", error);
    res.status(500).json({ error: "Failed to fetch comments" });
  }
};

// GET comment by ID
const getCommentById = async (req, res) => {
  try {
    const commentId = parseInt(req.params.id);

    const comment = await prisma.comment.findUnique({
      where: { id: commentId },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
        video: true,
      },
    });

    if (!comment) {
      return res.status(404).json({ error: "Comment not found" });
    }

    res.status(200).json(comment);
  } catch (error) {
    console.error("getCommentById error:", error);
    res.status(500).json({ error: "Failed to fetch comment" });
  }
};

// POST create comment
const createComment = async (req, res) => {
  try {
    const { text, userId, videoId } = req.body;

    if (!text || !userId || !videoId) {
      return res.status(400).json({ error: "Required fields missing" });
    }

    const user = await prisma.user.findUnique({
      where: { id: parseInt(userId) },
    });

    const video = await prisma.video.findUnique({
      where: { id: parseInt(videoId) },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    if (!video) {
      return res.status(404).json({ error: "Video not found" });
    }

    const newComment = await prisma.comment.create({
      data: {
        text,
        userId: parseInt(userId),
        videoId: parseInt(videoId),
      },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
        video: true,
      },
    });

    res.status(201).json(newComment);
  } catch (error) {
    console.error("createComment error:", error);
    res.status(500).json({ error: "Failed to create comment" });
  }
};

// PUT update comment
const updateComment = async (req, res) => {
  try {
    const commentId = parseInt(req.params.id);
    const { text } = req.body;

    const existingComment = await prisma.comment.findUnique({
      where: { id: commentId },
    });

    if (!existingComment) {
      return res.status(404).json({ error: "Comment not found" });
    }

    const updatedComment = await prisma.comment.update({
      where: { id: commentId },
      data: {
        text: text ?? existingComment.text,
      },
    });

    res.status(200).json(updatedComment);
  } catch (error) {
    console.error("updateComment error:", error);
    res.status(500).json({ error: "Failed to update comment" });
  }
};

// DELETE comment
const deleteComment = async (req, res) => {
  try {
    const commentId = parseInt(req.params.id);

    const existingComment = await prisma.comment.findUnique({
      where: { id: commentId },
    });

    if (!existingComment) {
      return res.status(404).json({ error: "Comment not found" });
    }

    await prisma.comment.delete({
      where: { id: commentId },
    });

    res.status(204).end();
  } catch (error) {
    console.error("deleteComment error:", error);
    res.status(500).json({ error: "Failed to delete comment" });
  }
};

// TEMP placeholders for comment likes
const likeComment = async (req, res) => {
  res.status(200).json({ message: "Comment like feature not added yet" });
};

const unlikeComment = async (req, res) => {
  res.status(200).json({ message: "Comment unlike feature not added yet" });
};

module.exports = {
  getAllComments,
  getCommentById,
  createComment,
  updateComment,
  deleteComment,
  likeComment,
  unlikeComment,
};