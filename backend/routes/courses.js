const express = require('express');
const { Course, Module, Quiz } = require('../models');
const router = express.Router();

// Get all courses
router.get('/', async (req, res) => {
    const courses = await Course.findAll({ include: Module });
    res.json(courses);
});

// Get modules of a course
router.get('/:courseId/modules', async (req, res) => {
    const modules = await Module.findAll({ where: { CourseId: req.params.courseId } });
    res.json(modules);
});

// Add module (Instructor only)
router.post('/:courseId/modules', async (req, res) => {
    const { title, content, difficulty_level } = req.body;
    const module = await Module.create({ title, content, difficulty_level, CourseId: req.params.courseId });
    res.json(module);
});

module.exports = router;
