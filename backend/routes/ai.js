const express = require('express');
const router = express.Router();
const axios = require('axios');
const { OPENAI_API_KEY } = require('../config');

// AI content generation route
router.post('/generate', async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    // Call OpenAI API
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini", // or "gpt-4" if enabled for your account
        messages: [{ role: "user", content: prompt }],
      },
      {
        headers: {
          "Authorization": `Bearer ${OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const aiContent = response.data.choices[0].message.content;
    res.json({ content: aiContent });

  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: "AI generation failed" });
  }
});

module.exports = router;

