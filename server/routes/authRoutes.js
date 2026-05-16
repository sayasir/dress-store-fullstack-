const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// 1. OTP அனுப்பும் API பாத் (POST)
router.post('/send-otp', authController.sendOtp);

// 2. ரிஜிஸ்டர் செய்யும் API பாத் (POST)
router.post('/register', authController.registerUser);

module.exports = router;