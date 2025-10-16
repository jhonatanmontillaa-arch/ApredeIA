const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
    category_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    question_text: { type: String, required: true },
    options: [{ type: String, required: true }], // 4 opciones
    correct_answer: { type: String, required: true },
    explanation: { type: String },
    difficulty: { type: Number, min: 1, max: 5, default: 1 },
    tags: [{ type: String }],
    created_at: { type: Date, default: Date.now }
});

const Question = mongoose.model('Question', questionSchema);
module.exports = Question;
