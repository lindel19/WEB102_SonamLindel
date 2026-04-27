const prisma = require("../lib/prisma");

// GET all videos
const getAllVideos = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 5;
    const cursor = req.query.cursor ? parseInt(req.query.cursor) : undefined;

    const videos = await prisma.video.findMany({
      take: limit + 1,
      ...(cursor && {
        cursor: { id: cursor },
        skip: 1,
      }),
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
        comments: true,
        likes: true,
      },
      orderBy: {
        id: "desc",
      },
    });

    let nextCursor = null;
    let hasNextPage = false;

    if (videos.length > limit) {
      const nextItem = videos.pop();
      nextCursor = nextItem.id;
      hasNextPage = true;
    }

    res.status(200).json({
      videos,
      nextCursor,
      hasNextPage,
    });
  } catch (error) {
    console.error("getAllVideos error:", error);
    res.status(500).json({ error: "Failed to fetch videos" });
  }
};

// GET video by ID
const getVideoById = async (req, res) => {
  try {
    const videoId = parseInt(req.params.id);

    const video = await prisma.video.findUnique({
      where: { id: videoId },
      include: {
        user: {
          select: {
            id: true,
            username: true,
            email: true,
          },
        },
      },
    });

    if (!video) {
      return res.status(404).json({ error: "Video not found" });
    }

    res.status(200).json(video);
  } catch (error) {
    console.error("getVideoById error:", error);
    res.status(500).json({ error: "Failed to fetch video" });
  }
};

// POST create a new video
const createVideo = async (req, res) => {
  try {
    const { caption, videoUrl, userId } = req.body;

    if (!caption || !videoUrl || !userId) {
      return res.status(400).json({ error: "caption, videoUrl and userId are required" });
    }

    const userExists = await prisma.user.findUnique({
      where: { id: parseInt(userId) },
    });

    if (!userExists) {
      return res.status(404).json({ error: "User does not exist" });
    }

    const newVideo = await prisma.video.create({
      data: {
        caption,
        videoUrl,
        userId: parseInt(userId),
      },
    });

    res.status(201).json(newVideo);
  } catch (error) {
    console.error("createVideo error:", error);
    res.status(500).json({ error: "Failed to create video" });
  }
};

// PUT update video
const updateVideo = async (req, res) => {
  try {
    const videoId = parseInt(req.params.id);
    const { caption, videoUrl } = req.body;

    const existingVideo = await prisma.video.findUnique({
      where: { id: videoId },
    });

    if (!existingVideo) {
      return res.status(404).json({ error: "Video not found" });
    }

    const updatedVideo = await prisma.video.update({
      where: { id: videoId },
      data: {
        caption: caption ?? existingVideo.caption,
        videoUrl: videoUrl ?? existingVideo.videoUrl,
      },
    });

    res.status(200).json(updatedVideo);
  } catch (error) {
    console.error("updateVideo error:", error);
    res.status(500).json({ error: "Failed to update video" });
  }
};

// DELETE video
const deleteVideo = async (req, res) => {
  try {
    const videoId = parseInt(req.params.id);

    const existingVideo = await prisma.video.findUnique({
      where: { id: videoId },
    });

    if (!existingVideo) {
      return res.status(404).json({ error: "Video not found" });
    }

    await prisma.video.delete({
      where: { id: videoId },
    });

    res.status(204).end();
  } catch (error) {
    console.error("deleteVideo error:", error);
    res.status(500).json({ error: "Failed to delete video" });
  }
};


const getVideoComments = async (req, res) => {
  res.status(200).json([]);
};

const getVideoLikes = async (req, res) => {
  res.status(200).json([]);
};

const likeVideo = async (req, res) => {
  res.status(200).json({ message: "Like feature not added yet" });
};

const unLikeVideo = async (req, res) => {
  res.status(200).json({ message: "Unlike feature not added yet" });
};

module.exports = {
  getAllVideos,
  getVideoById,
  createVideo,
  updateVideo,
  deleteVideo,
  getVideoComments,
  getVideoLikes,
  likeVideo,
  unLikeVideo,
};