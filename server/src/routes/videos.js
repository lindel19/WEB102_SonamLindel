const express = require('express');
const router = express.Router();
const videoController = require('../controllers/videoController');

// GET /api/videos
router.get('/', videoController.getAllVideos);

// POST /api/videos
router.post('/', videoController.createVideo);

// GET /api/videos/:id
router.get('/:id', videoController.getVideoById);

// PUT /api/videos/:id
router.put('/:id', videoController.updateVideo);

// DELETE /api/videos/:id
router.delete('/:id', videoController.deleteVideo);

// GET /api/videos/:id/comments
router.get('/:id/comments', videoController.getVideoComments);

// GET /api/videos/:id/likes
router.get('/:id/likes', videoController.getVideoLikes);

// POST /api/videos/:id/likes
router.post('/:id/likes', videoController.likeVideo);

// DELETE /api/videos/:id/likes
router.delete('/:id/likes', videoController.unLikeVideo);

module.exports = router;