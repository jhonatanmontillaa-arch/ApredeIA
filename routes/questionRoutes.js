const express = require('express');
const router = express.Router();
const { createQuestion } = require('../controllers/questionControllers');

router.post('/create', createQuestion);

module.exports = router;
