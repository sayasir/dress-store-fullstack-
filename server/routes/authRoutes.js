const express = require('express');
const router = express.Router();


const { sendOtp, registerUser } = require('../controllers/authController');


router.post('/send-otp', sendOtp);
router.post('/verify-otp', registerUser);

module.exports = router;