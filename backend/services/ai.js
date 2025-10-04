const express = require('express');
const { generateContent } = require('../services/ai');
const router = express.Router();

router.post('/generate', async (req, res) => {
    const { topic } = req.body;
    const content = await generateContent(topic);
    res.json({ content });
});

module.exports = router;
