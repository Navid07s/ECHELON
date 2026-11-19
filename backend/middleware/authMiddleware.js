const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access denied. No token provided."
            });
        }

        const token = authHeader.split(" ")[1];

        console.log("JWT secret loaded:", !!process.env.JWT_SECRET);
console.log("Token received:", !!token);

const decoded = jwt.verify(
    token,
    process.env.JWT_SECRET
);

console.log("Token verified successfully");

        req.admin = decoded;

        next();

    } catch (error) {
        console.log("JWT verification error:", error.name, error.message);
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token."
        });
    }
};

module.exports = protect;