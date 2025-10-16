const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email:    { type: String, required: true, unique: true },
    password_hash: { type: String, required: true },
    created_at: { type: Date, default: Date.now },
    last_login: Date,
    learning_stats: {
        total_quizzes: { type: Number, default: 0 },
        correct_answers: { type: Number, default: 0 },
    }
});

module.exports = mongoose.model('User', userSchema);
