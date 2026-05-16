// 🎯 மிக முக்கியம்: உங்கள் db.js ஃபைலை கண்ட்ரோலரின் மேலே இம்போர்ட் செய்தாச்சு!
const db = require('../db/db'); 
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');

// 1. Nodemailer Transporter செட்டப்
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// 🚀 2. Send OTP Controller (உங்களுடைய Pool Query கான்செப்டில்)
exports.sendOtp = async (req, res) => {
    try {
        const { name, email, password_hash } = req.body;

        // 🔍 செக்கிங்: இந்த மின்னஞ்சல் ஏற்கனவே இருக்கிறதா?
        // உங்கள் db.query() நேரடியாக பூலில் இருந்து ஒரு கனெக்ஷனை எடுத்து இந்த குவெரியை ரன் செய்யும்
        const userExists = await db.query('SELECT * FROM users WHERE email = $1', [email]);
        
        if (userExists.rows.length > 0) {
            if (userExists.rows[0].email_verified === true) {
                return res.status(400).json({ 
                    success: false, 
                    message: "Email is already registered and verified! Please Login." 
                });
            }
        }

        // 🎲 3. 6-Digit OTP ஜெனரேட் செய்தல்
        const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();

        // ⏳ 4. 1 நிமிடம் எக்ஸ்பைரி டைம் (தற்போதைய நேரம் + 1 நிமிடம்)
        const expiryTime = new Date(Date.now() + 1 * 60 * 1000); 

        // 🔑 5. பாஸ்வேர்டை ஹேஷ் செய்தல்
        const salt = await bcrypt.genSalt(10);
        const securedPassword = await bcrypt.hash(password_hash, salt);

        // ✉️ 6. மின்னஞ்சல் வடிவமைப்பு
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: '🎯 Verify Your Email - Dress Shop',
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px; max-width: 600px; margin: 0 auto;">
                    <h2>Welcome to Dress Shop!</h2>
                    <p>Hi <strong>${name}</strong>,</p>
                    <p>Use the following 6-digit OTP to verify your email. Valid for <strong>1 minute</strong>.</p>
                    <div style="background: #f4f4f4; padding: 15px; font-size: 28px; font-weight: bold; letter-spacing: 6px; text-align: center; color: #333; margin: 20px 0;">
                        ${generatedOtp}
                    </div>
                </div>
            `
        };

        // 📤 7. மெயிலை அனுப்புகிறோம்
        await transporter.sendMail(mailOptions);
        console.log(`====================================`);
        console.log(`📨 Live OTP Sent to ${email}: ${generatedOtp}`);
        console.log(`====================================`);

        // 🗄️ 8. டேட்டாபேஸ் டேபிளில் டேட்டாவை நிரப்புதல் (Pool Query மூலம் Upsert)
        if (userExists.rows.length > 0) {
            // வெரிஃபை ஆகாத பழைய அக்கவுண்ட் இருந்தால் UPDATE
            await db.query(
                `UPDATE users 
                 SET name = $1, password_hash = $2, otp_code = $3, otp_expiry = $4, updated_at = CURRENT_TIMESTAMP 
                 WHERE email = $5`,
                [name, securedPassword, generatedOtp, expiryTime, email]
            );
            console.log(`🔄 DB Updated using Pool for: ${email}`);
        } else {
            // முற்றிலும் புதிய யூசர் என்றால் INSERT
            await db.query(
                `INSERT INTO users (name, email, password_hash, otp_code, otp_expiry, email_verified, provider) 
                 VALUES ($1, $2, $3, $4, $5, false, 'local')`,
                [name, email, securedPassword, generatedOtp, expiryTime]
            );
            console.log(`📥 DB Inserted using Pool for: ${email}`);
        }

        return res.status(200).json({
            success: true,
            message: `OTP has been sent successfully to ${email}. Valid for 1 minute.`
        });

    } catch (error) {
        console.error("❌ Error in sendOtp Controller:", error);
        return res.status(500).json({ 
            success: false, 
            message: "Failed to process request. Server Error." 
        });
    }
};
// 2. Register User
// verifyOtp// 🎯 3. Verify OTP - ஃப்ரண்ட்எண்ட் அனுப்பும் மின்னஞ்சல் மற்றும் OTP-ஐ கன்சோல் செய்து சரிபார்த்தல்
// 🎯 3. Verify OTP & Complete Registration (Pool Query மூலம் சரிபார்த்தல்)
exports.registerUser = async (req, res) => {
    try {
        // 📥 ஃப்ரண்ட்எண்டில் இருந்து வரும் email மற்றும் otp-ஐ req.body-யில் இருந்து பிரிக்கிறோம்
        const { email, otp } = req.body;

        console.log("====================================");
        console.log("🚀 Yasir, registerUser (Verify OTP) is Executed!");
        console.log("📧 Verification Email :", email);
        console.log("🔢 Received OTP Code  :", otp);
        console.log("====================================");

        // 1️⃣ டேட்டாபேஸில் இந்த மின்னஞ்சல் முகவரி இருக்கிறதா என்று தேடுகிறோம்
        const userResult = await db.query('SELECT * FROM users WHERE email = $1', [email]);

        if (userResult.rows.length === 0) {
            return res.status(404).json({ 
                success: false, 
                message: "User not found! Please register again." 
            });
        }

        const user = userResult.rows[0];

        // 2️⃣ செக்கிங்: பயனர் ஏற்கனவே வெரிஃபை செய்யப்பட்டுவிட்டாரா?
        if (user.email_verified === true) {
            return res.status(400).json({ 
                success: false, 
                message: "Email is already verified. Please login!" 
            });
        }

        // 3️⃣ செக்கிங்: பயனர் டைப் செய்த OTP-யும், டேட்டாபேஸில் நாம் சேமித்த OTP-யும் சமமா?
        if (user.otp_code !== otp) {
            return res.status(400).json({ 
                success: false, 
                message: "❌ Invalid OTP! Please check the 6-digit code sent to your email." 
            });
        }

        // 4️⃣ செக்கிங்: 1 நிமிட எக்ஸ்பைரி டைம் கடந்துவிட்டதா? (Time Validation)
        const currentTime = new Date();
        const otpExpiryTime = new Date(user.otp_expiry);

        if (currentTime > otpExpiryTime) {
            return res.status(400).json({ 
                success: false, 
                message: "⏳ OTP has expired! Please click 'Change Details' or refresh to get a new OTP." 
            });
        }

        // 5️⃣ எல்லாம் சரியாக இருந்தால் -> email_verified = true ஆக்குதல், பாதுகாப்பிற்காக OTP விபரங்களை NULL ஆக்குதல்
        // (ஏனெனில் ஒருமுறை பயன்படுத்திய OTP-ஐ மீண்டும் பயன்படுத்தக் கூடாது)
        await db.query(
            `UPDATE users 
             SET email_verified = true, otp_code = NULL, otp_expiry = NULL, updated_at = CURRENT_TIMESTAMP 
             WHERE email = $1`,
            [email]
        );

        console.log(`✅ Success: Yasir, User ${email} has been successfully verified in Neon DB!`);

        // ஃப்ரண்ட்எண்டிற்கு வெற்றிகரமான பதிலை அனுப்புகிறோம்
        return res.status(200).json({
            success: true,
            message: "Email verified successfully! Your registration is now complete."
        });

    } catch (error) {
        console.error("❌ Error in registerUser Controller:", error);
        return res.status(500).json({ 
            success: false, 
            message: "Server Error during email verification. Please try again." 
        });
    }
};