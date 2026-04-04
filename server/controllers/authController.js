// WHY: bcryptjs hashes passwords — pure JS version works on Windows without build tools
import bcrypt from 'bcryptjs';
// WHY: jsonwebtoken creates and verifies JWT tokens
import jwt from 'jsonwebtoken';

import User from '../models/User.js';

// WHY: this helper creates a JWT token from a user's id
// we put it here so both register and login can reuse it
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },            // WHY: we encode the user's id inside the token
    process.env.JWT_SECRET,    // WHY: secret key signs the token — only our server can verify it
    { expiresIn: '7d' }        // WHY: token expires in 7 days — user must login again after that
  );
};

// REGISTER
export const register = async (req, res) => {
  try {
    // WHY: we destructure the three fields we expect from the request body
    const { username, email, password } = req.body;

    // WHY: basic validation — if any field is missing, reject immediately
    if (!username || !email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // WHY: check if a user with this email already exists
    // unique:true in schema prevents duplicates at DB level, but we check here for a clean error message
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // WHY: we never store plain text passwords
    // bcrypt.hash(password, 10) — 10 is the salt rounds, higher = more secure but slower
    const hashedPassword = await bcrypt.hash(password, 10);

    // WHY: create the new user in MongoDB with the hashed password
    const user = await User.create({
      username,
      email,
      password: hashedPassword
    });

    // WHY: generate a token immediately after register so user is logged in right away
    const token = generateToken(user._id);

    // WHY: we send back the token and basic user info — frontend stores the token
    // we never send the password back, even hashed
    res.status(201).json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // WHY: both fields are required for login
    if (!email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // WHY: find the user by email — if not found, they haven't registered
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // WHY: bcrypt.compare checks the plain text password against the stored hash
    // it never decrypts — it re-hashes and compares
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // WHY: generate token after successful login
    const token = generateToken(user._id);

    res.status(200).json({
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};