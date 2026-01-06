const express = require('express');
const { getPricesForComponent, createOrUpdatePrice } = require('../controllers/priceController');
const auth = require('../middleware/auth');
const { isAdmin } = require('../middleware/auth');

const router = express.Router();

// #swagger.tags = ['Prix']
// #swagger.summary = 'Get prices by component'
router.get('/component/:componentId', getPricesForComponent);

// #swagger.tags = ['Prix']
// #swagger.summary = 'Create or update price (admin only)'
router.post('/', auth, isAdmin, createOrUpdatePrice);

module.exports = router;