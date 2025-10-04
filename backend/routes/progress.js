const express = require('express');
const { Progress, Module } = require('../models');
const router = express.Router();

router.get('/:userId', async (req, res) => {
    const { userId } = req.params;
    const progress = await Progress.findAll({ 
        where: { UserId: userId }, 
        include: Module 
    });
    res.json(progress);
});

module.exports = router;
