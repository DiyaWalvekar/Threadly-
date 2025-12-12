const express = require('express');
const { loginUser, signupUser } = require('../controllers/auth');

const router = express.Router();

// ------------------ Auth Routes ------------------ //
router.post('/signup', signupUser);
router.post('/login', loginUser);

module.exports = router;
