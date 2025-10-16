const express = require('express');
const router = express.Router();
const { createCategory } = require('../controllers/categoryControllers');

// POST /categories/create
router.post('/create', createCategory);

module.exports = router;
