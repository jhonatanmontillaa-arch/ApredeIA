const Question = require('../models/questionModels');

// Crear pregunta asociada a una categoría
const createQuestion = async (req, res) => {
    try {
        const { category_id, question_text, options, correct_answer, explanation, difficulty } = req.body;

    if (!category_id || !question_text || !options || !correct_answer) {
        return res.status(400).json({ message: 'Faltan campos obligatorios' });
    }

    if (options.length !== 4) {
        return res.status(400).json({ message: 'Debe haber exactamente 4 opciones' });
    }

    const newQuestion = new Question({
        category_id,
        question_text,
        options,
        correct_answer,
        explanation,
        difficulty
    });

    await newQuestion.save();
    res.status(201).json({ message: 'Pregunta creada correctamente', question: newQuestion });
    } catch (error) {
    res.status(500).json({ message: 'Error al crear pregunta', error: error.message });
    }
};

module.exports = { createQuestion };
