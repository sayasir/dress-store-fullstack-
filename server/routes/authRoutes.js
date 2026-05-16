const express = require('express');
const router = express.Router();


const { sendOtp, registerUser } = require('../controllers/authController');


router.get('/send-otp', sendOtp);
router.get('/register', registerUser);

module.exports = router;