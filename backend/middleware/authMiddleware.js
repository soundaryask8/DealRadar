const { adminAuth } = require("../config/firebase");

const authMiddleware = async (req, res, next) => {
    try {
        // 1. Get the Authorization header
        const authHeader = req.headers.authorization;

        // 2. Check whether the token exists
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Authentication token missing"
            });
        }

        // 3. Extract the token
        const token = authHeader.split(" ")[1];

        // 4. Verify the token using Firebase
        const decodedToken = await adminAuth.verifyIdToken(token);

        // 5. Attach user information to the request
        req.user = decodedToken;

        // 6. Allow the request to continue
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

module.exports = authMiddleware;