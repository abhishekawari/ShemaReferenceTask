const express = require("express");
const router = express.Router();
const Post = require("../models/Post");
const User = require("../models/User");

// POST /posts
router.post("/", async (req, res) => {
    try {
        const { title, content, userId } = req.body;

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const post = new Post({
            title,
            content,
            user: userId
        });

        await post.save();

        res.status(201).json({
            message: "Post created successfully",
            post
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// GET /posts with populated user
router.get("/", async (req, res) => {
    try {
        const posts = await Post.find().populate("user", "name email");

        res.status(200).json(posts);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;