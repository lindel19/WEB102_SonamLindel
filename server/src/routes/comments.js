const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');

// GET /api/comments
router.get('/', commentController.getAllComments);

// POST /api/comments
router.post('/', commentController.createComment);

// GET /api/comments/:id
router.get('/:id', commentController.getCommentById);

// PUT /api/comments/:id
router.put('/:id', commentController.updateComment);

// DELETE /api/comments/:id
router.delete('/:id', commentController.deleteComment);

// POST /api/comments/:id/likes
router.post('/:id/likes', commentController.likeComment);

// DELETE /api/comments/:id/likes
router.delete('/:id/likes', commentController.unlikeComment);

module.exports = router;