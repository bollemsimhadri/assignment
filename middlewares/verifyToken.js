const jwt = require("jsonwebtoken");
const User = require("../models/User");
const dotEnv = require("dotenv");

dotEnv.config();
const secretKey = process.env.MY_SECRET_KEY;

const verifyToken = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(400).json({ error: "Authorization header missing" });
    }

    const token = authHeader.split(" ")[1]; // Extract token from "Bearer <token>"

    if (!token) {
        return res.status(400).json({ error: "Token is required" });
    }

    try {
        const decoded = jwt.verify(token, secretKey);

        const user = await User.findById(decoded.userId);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        req.userId = decoded.userId; // attach user ID to request
        next();
    } catch (error) {
        console.log(error);
        return res.status(401).json({ error: "Invalid or expired token" });
    }
};

module.exports = verifyToken;
