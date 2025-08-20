// backend/middleware/protectRoute.js
import jwt from 'jsonwebtoken';
import User from '../models/user.modal.js';

const protectRoute = async (req, res, next) => {
    try {

        const token = req.cookies.token;
        console.log('Token:', token);
        if (!token) {
            return res.status(401).json({ message: 'Unauthorized access - no token found' });
        }

        // Verify the token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded) {
            return res.status(401).json({ message: 'Unauthorized access - invalid token' });
        }

        const user = await User.findOne(decoded.userId).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'Unauthorized access - user not found' });
        }

        req.user = user; // Attach user to request object
        next(); // Proceed to the next middleware or route handler

    } catch (error) {
        console.error('Error in protectRoute:', error.message);
        return res.status(500).json({ message: 'Internal server error' });
    }
}

export default protectRoute;
