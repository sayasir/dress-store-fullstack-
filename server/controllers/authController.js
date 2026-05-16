// 1. Send OTP - வெறும் கன்சோல் செக் மட்டும்
exports.sendOtp = async (req, res) => {
    try {
        // உங்கள் பேக்கெண்ட் டெர்மினலில் இது பிரிண்ட் ஆகும்
        console.log("====================================");
        console.log("🚀 Yasir, sendOtp API is Working Perfectly!");
        console.log("====================================");

        res.status(200).json({
            success: true,
            message: "Success! sendOtp API route is connected."
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};

// 2. Register - வெறும் கன்சோல் செக் மட்டும்
exports.registerUser = async (req, res) => {
    try {
        console.log("====================================");
        console.log("🚀 Yasir, registerUser API is Working Perfectly!");
        console.log("====================================");

        res.status(200).json({
            success: true,
            message: "Success! registerUser API route is connected."
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error" });
    }
};