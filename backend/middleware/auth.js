import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
    try {
        let token =  req.headers.authorization;

        // If token starts with Bearer, remove it
        if (token && token.startsWith("Bearer ")) {
            token = token.split(" ")[1];
        }

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not Authorized. Please log in again."
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Store userId in req for later use
        req.body.userId = decoded.id;

        next();
    } catch (error) {
        console.error("JWT verify error:", error);
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};

export default authMiddleware;
