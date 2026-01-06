const express = require('express');
const { getConfigurations, getConfiguration, createConfiguration, updateConfiguration, deleteConfiguration, exportToPDF, calculateTotalCost } = require('../controllers/configurationController');
const auth = require('../middleware/auth');

const router = express.Router();

// #swagger.tags = ['Configurations']
// #swagger.summary = 'Get my configurations'
router.get('/', auth, getConfigurations);

// #swagger.tags = ['Configurations']
// #swagger.summary = 'Get configuration by id'
router.get('/:id', auth, getConfiguration);

// #swagger.tags = ['Configurations']
// #swagger.summary = 'Create configuration'
router.post('/', auth, createConfiguration);

// #swagger.tags = ['Configurations']
// #swagger.summary = 'Update configuration'
router.put('/:id', auth, updateConfiguration);

// #swagger.tags = ['Configurations']
// #swagger.summary = 'Delete configuration'
router.delete('/:id', auth, deleteConfiguration);

// #swagger.tags = ['Configurations']
// #swagger.summary = 'Calculate total cost'
router.post('/calculate', calculateTotalCost);

// #swagger.tags = ['Configurations']
// #swagger.summary = 'Export configuration to PDF'
router.get('/:id/export', auth, exportToPDF);

module.exports = router;