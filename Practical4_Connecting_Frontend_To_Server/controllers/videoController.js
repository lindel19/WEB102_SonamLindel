let videos = [
  {
    id: 1,
    title: "Nature Clip",
    caption: "Beautiful nature",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    likes: 120,
    userId: 2,
    comments: [],
  },
  {
    id: 2,
    title: "City Night",
    caption: "Night vibes",
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    likes: 85,
    userId: 3,
    comments: [],
  },
  {
    id: 3,
    title: "Travel Reel",
    caption: "Adventure time",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    likes: 230,
    userId: 2,
    comments: [],
  },
];

export const getVideos = (req, res) => {
  res.status(200).json(videos);
};

export const getFollowingVideos = (req, res) => {
  const currentUser = req.user;

  const followingIds = currentUser.following || [];

  const followingVideos = videos.filter((video) =>
    followingIds.includes(video.userId)
  );

  res.status(200).json(followingVideos);
};

export const likeVideo = (req, res) => {
  const { id } = req.params;
  const video = videos.find((v) => v.id === Number(id));

  if (!video) {
    return res.status(404).json({ message: "Video not found" });
  }

  video.likes += 1;

  res.status(200).json({
    message: "Video liked successfully",
    video,
  });
};

export const addComment = (req, res) => {
  const { id } = req.params;
  const { text } = req.body;

  const video = videos.find((v) => v.id === Number(id));

  if (!video) {
    return res.status(404).json({ message: "Video not found" });
  }

  if (!text || text.trim() === "") {
    return res.status(400).json({ message: "Comment text is required" });
  }

  const newComment = {
    id: video.comments.length + 1,
    userId: req.user.id,
    text,
  };

  video.comments.push(newComment);

  res.status(201).json({
    message: "Comment added successfully",
    comment: newComment,
    video,
  });
};

export const uploadVideo = (req, res) => {
  const { title, caption, videoUrl } = req.body;

  if (!title || !caption || !videoUrl) {
    return res.status(400).json({
      message: "Title, caption, and videoUrl are required",
    });
  }

  const newVideo = {
    id: videos.length + 1,
    title,
    caption,
    videoUrl,
    likes: 0,
    userId: req.user.id,
    comments: [],
  };

  videos.push(newVideo);

  res.status(201).json({
    message: "Video uploaded successfully",
    video: newVideo,
  });
};