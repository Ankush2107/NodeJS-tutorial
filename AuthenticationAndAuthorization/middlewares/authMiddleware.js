import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
    let token;
    // 1. Check if the "Authorization" header exists and start with "Bearer"
    // Format : "Bearer eyJhzGciojmfsajg....."
    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Get the token string (remove Bearer)
            token = req.headers.authorization.split(' ')[1];
            // verify the token (Decode it)
            const decode = jwt.verify(token, process.env.JWT_SECRET);
            // Find the user in DB based on the ID inside the token
            // Attach the user to the request object so the controller can use it
            req.user = await User.findById(decode.id).select('-password');
            next();
            return;
        } catch (error) {
            console.error(error)
            res.status(401).json({ success: false, message: "Not authorized, token failed" })
            return;
        }
    }
    if(!token) {
        res.status(401).json({ success: false, message: "Not authorized, no token" })
    }
}