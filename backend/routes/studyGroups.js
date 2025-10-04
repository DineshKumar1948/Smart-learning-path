const express = require('express');
const { StudyGroup, GroupMessage, User } = require('../models/studyGroup');
const router = express.Router();

// Get all groups
router.get('/', async (req, res) => {
    const groups = await StudyGroup.findAll();
    res.json(groups);
});

// Post message
router.post('/:groupId/message', async (req, res) => {
    const { groupId } = req.params;
    const { userId, content } = req.body;
    const msg = await GroupMessage.create({ UserId: userId, StudyGroupId: groupId, content });
    res.json(msg);
});

module.exports = router;
