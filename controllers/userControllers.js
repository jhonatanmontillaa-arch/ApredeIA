// controllers/userControllers.js
const User = require('../models/userModels');

// Crear usuario nuevo
exports.registerUser = async (req, res) => {
    try {
        const { username, email, password_hash } = req.body;

    // Validación básica
    if (!username || !email || !password_hash) {
        return res.status(400).json({ message: 'Faltan campos obligatorios' });
    }

    // Crear usuario
    const newUser = new User({ username, email, password_hash });
    await newUser.save();

    res.status(201).json({ message: 'Usuario creado correctamente', user: newUser });
    } catch (error) {
    res.status(500).json({ message: 'Error al crear usuario', error: error.message });
    }
};
