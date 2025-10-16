// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userControllers');

// Ruta para crear usuario
router.post('/register', userController.registerUser);

module.exports = router;
