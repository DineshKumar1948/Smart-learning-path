const { Sequelize, DataTypes } = require('sequelize');
const { DB } = require('../config');

const sequelize = new Sequelize(DB.NAME, DB.USER, DB.PASSWORD, {
    host: DB.HOST,
    dialect: DB.DIALECT
});

const User = sequelize.define('User', {
    name: DataTypes.STRING,
    email: { type: DataTypes.STRING, unique: true },
    password: DataTypes.STRING,
    role: { type: DataTypes.STRING, defaultValue: 'student' },
    learning_style: DataTypes.STRING
});

const Course = sequelize.define('Course', {
    title: DataTypes.STRING,
    description: DataTypes.TEXT,
    subject: DataTypes.STRING
});

const Module = sequelize.define('Module', {
    title: DataTypes.STRING,
    content: DataTypes.TEXT,
    difficulty_level: DataTypes.STRING
});

const Quiz = sequelize.define('Quiz', {
    question: DataTypes.TEXT,
    options: DataTypes.JSON,
    answer: DataTypes.STRING,
    difficulty: DataTypes.STRING
});

const Progress = sequelize.define('Progress', {
    quiz_score: DataTypes.INTEGER,
    completed_at: DataTypes.DATE
});

const StudyGroup = require('./StudyGroup')(sequelize, DataTypes);

// Relationships
Course.hasMany(Module);
Module.belongsTo(Course);

Module.hasMany(Quiz);
Quiz.belongsTo(Module);

User.hasMany(Progress);
Progress.belongsTo(User);
Module.hasMany(Progress);
Progress.belongsTo(Module);

module.exports = { sequelize, User, Course, Module, Quiz, Progress };
