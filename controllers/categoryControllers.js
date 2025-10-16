const Category = require('../models/categoryModels');

// Crear nueva categoría
const createCategory = async (req, res) => {
    try {
        const { name, description, difficulty_level, image_url } = req.body;

    const existing = await Category.findOne({ name });
    if (existing) {
        return res.status(400).json({ message: 'La categoría ya existe' });
    }

    const newCategory = new Category({
        name,
        description,
        difficulty_level,
        image_url
    });

    await newCategory.save();
    res.status(201).json({ message: 'Categoría creada correctamente', category: newCategory });
    } catch (error) {
    res.status(500).json({ message: 'Error en el servidor', error: error.message });
    }
};

module.exports = { createCategory };
