const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { JWT_SECRET } = require('../config');

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
    console.log("📩 Incoming Register Request:", req.body); // Debug log

    const { name, email, password, role, learning_style } = req.body;

    try {
        if (!name || !email || !password) {
            return res.status(400).json({ error: "Name, Email, and Password are required" });
        }

        const hashed = await bcrypt.hash(password, 10);

        const user = await User.create({ 
            name, 
            email, 
            password: hashed, 
            role: role || "student", 
            learning_style: learning_style || "general"
        });

        res.json({ message: 'User registered', user });
    } catch (err) {
        console.error("❌ Registration Error:", err);
        res.status(400).json({ error: err.message });
    }
});


// Login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ error: 'User not found' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid password' });

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
    res.json({ message: 'Login successful', token });
});

module.exports = router;
