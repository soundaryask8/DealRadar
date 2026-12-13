const { db } = require("../config/firebase");

const adminMiddleware = async (req, res, next) => {
    try {
        const userDoc = await db
            .collection("users")
            .doc(req.user.uid)
            .get();

        if (!userDoc.exists) {
            return res.status(403).json({
                message: "User profile not found"
            });
        }

        const userData = userDoc.data();

        if (userData.role !== "admin") {
            return res.status(403).json({
                message: "Admin access required"
            });
        }

        next();

    } catch (error) {
        console.error("Admin authorization failed:", error);

        return res.status(500).json({
            message: "Authorization check failed"
        });
    }
};

module.exports = adminMiddleware;