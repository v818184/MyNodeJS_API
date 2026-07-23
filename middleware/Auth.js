import jwt from 'jsonwebtoken';
import { User } from '../Model/userModel.js';

export const Authenticate = async (req, res, next) => {
    try {
        const token = req.header("Auth");
        if (!token) return res.status(400).json({ message: "please login" });
        const loginedUser = jwt.verify(token, process.env.JWT_Secret);
        const id = loginedUser.userId;
        let user = await User.findById(id);
        if (!user) return res.status(400).json({ message: "User not found" });
        req.user = user;
        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                success: false,
                message: "Token has expired",
            });
        }
        return res.status(401).json({
            success: false,
            message: "Invalid token",
        });
    }
}
