const jwt = require("jsonwebtoken");
const User = require("../models/User");

const authMiddleware = async (req, res, next) => {
    try {
        // 1. Get Authorization header
        const authHeader = req.headers.authorization;

        // 2. Check if header exists and starts with "Bearer "
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Not authorized. No token provided.",
            });
        }

        // 3. Extract token
        const token = authHeader.split(" ")[1];

        // 4. Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 5. Find user using the ID stored in the token
        const user = await User.findById(decoded.id).select("-password"); //pw field is excluded for security reasons

        // 6. Check if user still exists
        if (!user) {
            return res.status(401).json({
                message: "User not found.",
            });
        }

        // 7. Attach user to request object
        req.user = user;

        // 8. Move to the next middleware/controller
        next();
    } catch (error) {
        return res.status(401).json({
            message: "Not authorized. Invalid or expired token.",
        });
    }
};

module.exports = authMiddleware;