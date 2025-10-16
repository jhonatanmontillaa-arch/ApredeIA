const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    description: { type: String },
    difficulty_level: { type: Number, min: 1, max: 5, default: 1 },
    total_questions: { type: Number, default: 0 },
    image_url: { type: String }
});

const Category = mongoose.model('Category', categorySchema);
module.exports = Category;
