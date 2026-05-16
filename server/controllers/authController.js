// 1. Send OTP - வெறும் கன்சோல் செக் மற்றும் ரெஸ்பான்ஸ்
exports.sendOtp = async (req, res) => {
    try {
        console.log("====================================");
        console.log("🚀 Yasir, sendOtp API Controller is Executed!");
        console.log("====================================");

        return res.status(200).json({
            success: true,
            message: "Success! sendOtp API route + controller connected perfectly."
        });
    } catch (error) {
        console.error("Error in sendOtp:", error);
        return res.status(500).json({ success: false, message: "Server Error" });
    }
};

// 2. Register User
exports.registerUser = async (req, res) => {
    try {
        console.log("====================================");
        console.log("🚀 Yasir, registerUser API Controller is Executed!");
        console.log("====================================");

        return res.status(200).json({
            success: true,
            message: "Success! registerUser API route + controller connected perfectly."
        });
    } catch (error) {
        console.error("Error in registerUser:", error);
        return res.status(500).json({ success: false, message: "Server Error" });
    }
};