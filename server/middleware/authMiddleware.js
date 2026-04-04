// WHY: jsonwebtoken is used to verify the token the frontend sends
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const protect = async (req, res, next) => {
  try {
    // WHY: tokens are sent in the Authorization header as "Bearer <token>"
    // we check if the header exists and starts with "Bearer"
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No token, authorization denied' });
    }

    // WHY: we split "Bearer <token>" and take the second part — the actual token
    const token = authHeader.split(' ')[1];

    // WHY: jwt.verify checks if the token is valid and not expired
    // if invalid, it throws an error and we catch it below
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // WHY: we find the user from the id stored inside the token
    // we attach it to req.user so any route after this middleware can use it
    // .select('-password') means fetch everything EXCEPT the password
    req.user = await User.findById(decoded.id).select('-password');

    // WHY: next() passes control to the actual route handler
    next();

  } catch (error) {
    res.status(401).json({ message: 'Token is not valid' });
  }
};

export default protect;