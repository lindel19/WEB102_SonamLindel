const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

router.get("/", userController.getAllUsers);
router.get("/:id", userController.getUserById);

router.post("/:id/follow", userController.followUser);
router.delete("/:id/follow", userController.unfollowUser);

router.get("/:id/followers", userController.getFollowers);
router.get("/:id/following-feed", userController.getFollowingFeed);

module.exports = router;