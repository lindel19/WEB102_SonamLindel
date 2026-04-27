const prisma = require("../lib/prisma");

// GET all users
const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        username: true,
        email: true,
        videos: true,
      },
    });

    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch users" });
  }
};

// GET user by ID
const getUserById = async (req, res) => {
  try {
    const userId = parseInt(req.params.id);

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        videos: true,
      },
    });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch user" });
  }
};

// FOLLOW
const followUser = async (req, res) => {
  try {
    const followingId = parseInt(req.params.id);
    const { followerId } = req.body;

    if (!followerId) {
      return res.status(400).json({ error: "followerId required" });
    }

    if (parseInt(followerId) === followingId) {
      return res.status(400).json({ error: "Cannot follow yourself" });
    }

    const follow = await prisma.follow.create({
      data: {
        followerId: parseInt(followerId),
        followingId,
      },
    });

    res.status(201).json({ message: "Followed", follow });
  } catch (error) {
    if (error.code === "P2002") {
      return res.status(409).json({ error: "Already following" });
    }

    console.error(error);
    res.status(500).json({ error: "Follow failed" });
  }
};

// UNFOLLOW
const unfollowUser = async (req, res) => {
  try {
    const followingId = parseInt(req.params.id);
    const { followerId } = req.body;

    const deleted = await prisma.follow.deleteMany({
      where: {
        followerId: parseInt(followerId),
        followingId,
      },
    });

    if (deleted.count === 0) {
      return res.status(404).json({ error: "Follow not found" });
    }

    res.json({ message: "Unfollowed" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Unfollow failed" });
  }
};

// GET FOLLOWERS
const getFollowers = async (req, res) => {
  try {
    const userId = parseInt(req.params.id);

    const followers = await prisma.follow.findMany({
      where: { followingId: userId },
      include: {
        follower: true,
      },
    });

    res.json(followers);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch followers" });
  }
};

// GET FOLLOWING FEED
const getFollowingFeed = async (req, res) => {
  try {
    const userId = parseInt(req.params.id);

    const following = await prisma.follow.findMany({
      where: { followerId: userId },
      select: { followingId: true },
    });

    const ids = following.map(f => f.followingId);

    const videos = await prisma.video.findMany({
      where: {
        userId: { in: ids },
      },
      include: {
        user: true,
      },
      orderBy: {
        id: "desc",
      },
    });

    res.json(videos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Feed failed" });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  followUser,
  unfollowUser,
  getFollowers,
  getFollowingFeed,
};