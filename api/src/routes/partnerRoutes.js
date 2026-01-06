const express = require('express');
const { getPartners, getPartner, createPartner, updatePartner, deletePartner } = require('../controllers/partnerController');
const auth = require('../middleware/auth');
const { isAdmin } = require('../middleware/auth');

const router = express.Router();

// #swagger.tags = ['Partenaires']
// #swagger.summary = 'Get all partners'
router.get('/', getPartners);

// #swagger.tags = ['Partenaires']
// #swagger.summary = 'Get partner by id'
router.get('/:id', getPartner);

// #swagger.tags = ['Partenaires']
// #swagger.summary = 'Create partner (admin only)'
router.post('/', auth, isAdmin, createPartner);

// #swagger.tags = ['Partenaires']
// #swagger.summary = 'Update partner (admin only)'
router.put('/:id', auth, isAdmin, updatePartner);

// #swagger.tags = ['Partenaires']
// #swagger.summary = 'Delete partner (admin only)'
router.delete('/:id', auth, isAdmin, deletePartner);

module.exports = router;