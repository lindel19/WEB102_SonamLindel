const dataStore = {
  users: [
    {
      id: 1,
      username: 'lindel',
      email: 'lindel@example.com',
      name: 'Sonam Lindel',
      followers: [2],
      following: [2],
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      username: 'yangchen',
      email: 'yangchen@example.com',
      name: 'Yangchen',
      followers: [1],
      following: [1],
      createdAt: new Date().toISOString()
    }
  ],

  videos: [
    {
      id: 1,
      title: 'First TikTok Video',
      description: 'My first uploaded video',
      url: 'https://example.com/video1.mp4',
      userId: 1,
      likes: [2],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 2,
      title: 'Dance Video',
      description: 'A fun dance clip',
      url: 'https://example.com/video2.mp4',
      userId: 2,
      likes: [1],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ],

  comments: [
    {
      id: 1,
      text: 'Nice video!',
      userId: 2,
      videoId: 1,
      likes: [1],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    },
    {
      id: 2,
      text: 'Amazing content',
      userId: 1,
      videoId: 2,
      likes: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ],

  nextIds: {
    users: 3,
    videos: 3,
    comments: 3
  }
};

module.exports = dataStore;