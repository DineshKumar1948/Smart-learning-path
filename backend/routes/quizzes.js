const express = require('express');
const { Quiz, Progress, Module } = require('../models');
const router = express.Router();

// Get quiz for a module (adaptive)
router.get('/:moduleId', async (req, res) => {
    const { moduleId } = req.params;
    const { lastScore } = req.query; // optional: last quiz score to adjust difficulty

    let difficulty = 'easy';
    if (lastScore >= 80) difficulty = 'hard';
    else if (lastScore >= 50) difficulty = 'medium';

    const quizzes = await Quiz.findAll({ where: { ModuleId: moduleId, difficulty } });
    res.json(quizzes);
});

// Submit quiz result
router.post('/submit', async (req, res) => {
    const { userId, moduleId, score } = req.body;
    const progress = await Progress.create({
        UserId: userId,
        ModuleId: moduleId,
        quiz_score: score,
        completed_at: new Date()
    });
    res.json({ message: 'Progress saved', progress });
});

module.exports = router;
