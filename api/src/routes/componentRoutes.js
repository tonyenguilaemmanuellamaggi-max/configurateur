const express = require('express');
const { getComponents, getComponent, createComponent, updateComponent, deleteComponent } = require('../controllers/componentController');
const auth = require('../middleware/auth');
const { isAdmin } = require('../middleware/auth');

const router = express.Router();

// #swagger.tags = ['Composants']
// #swagger.summary = 'Get all components'
router.get('/', getComponents);

// #swagger.tags = ['Composants']
// #swagger.summary = 'Get component by id'
router.get('/:id', getComponent);

// #swagger.tags = ['Composants']
// #swagger.summary = 'Create component (admin only)'
router.post('/', auth, isAdmin, createComponent);

// #swagger.tags = ['Composants']
// #swagger.summary = 'Update component (admin only)'
router.put('/:id', auth, isAdmin, updateComponent);

// #swagger.tags = ['Composants']
// #swagger.summary = 'Delete component (admin only)'
router.delete('/:id', auth, isAdmin, deleteComponent);

module.exports = router;