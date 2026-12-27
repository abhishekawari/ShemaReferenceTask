const express = require("express");
const router = express.Router();
const User = require("../models/User");

// POST /users - Create User
router.post("/", async (req, res) => {
    try {
        const { name, email } = req.body;

        const user = new User({
            name,
            email
        });

        await user.save();

        res.status(201).json({
            message: "User created successfully",
            user
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// GET /users - Get All Users
router.get("/", async (req, res) => {
    try {
        const users = await User.find();

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;