const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware to protect routes (requires valid JWT)
const protect = async (req, res, next) => {
  try {
    let token;

    // Check if token exists in Authorization header
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({ error: 'Not authorized, no token provided' });
    }

    try {
      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from token (exclude password)
      req.user = await User.findById(decoded.id).select('-hashedPassword');

      if (!req.user) {
        return res.status(401).json({ error: 'User not found' });
      }

      next();
    } catch (error) {
      return res.status(401).json({ error: 'Not authorized, invalid token' });
    }
  } catch (error) {
    return res.status(500).json({ error: 'Server error in authentication' });
  }
};

// Middleware to check if user is admin
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ error: 'Access denied. Admin only.' });
  }
};

// Middleware to check if user is active
const activeOnly = (req, res, next) => {
  if (req.user && req.user.status === 'active') {
    next();
  } else {
    res.status(403).json({ error: 'Access denied. Your account is inactive.' });
  }
};

module.exports = { protect, adminOnly, activeOnly };
