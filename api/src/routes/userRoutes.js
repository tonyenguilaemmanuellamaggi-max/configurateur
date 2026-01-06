const express = require('express');
const { register, login, getMe, getUsers, getUserDetails } = require('../controllers/userController');
const auth = require('../middleware/auth');
const { isAdmin } = require('../middleware/auth');

const router = express.Router();

// #swagger.tags = ['Utilisateurs']
// #swagger.summary = 'Register a new user'
router.post('/register', register);

// #swagger.tags = ['Utilisateurs']
// #swagger.summary = 'Login user'
router.post('/login', login);

// #swagger.tags = ['Utilisateurs']
// #swagger.summary = 'Get current user profile'
router.get('/me', auth, getMe);

// #swagger.tags = ['Utilisateurs']
// #swagger.summary = 'Get all users (admin only)'
router.get('/', auth, isAdmin, getUsers);

// #swagger.tags = ['Utilisateurs']
// #swagger.summary = 'Get user details (admin only)'
router.get('/:id', auth, isAdmin, getUserDetails);

module.exports = router;