const express = require('express');
const { getCategories } = require('../controllers/categoryController');

const router = express.Router();

// #swagger.tags = ['Catégories']
// #swagger.summary = 'Get all categories'
router.get('/', getCategories);

module.exports = router;