const jwt = require('jsonwebtoken');
const User = require('../models/User');

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Authorization token required',
        status: 401,
      });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret');

    const user = await User.findById(decoded.id);
    if (!user || !user.isActive) {
      return res.status(401).json({
        message: 'Invalid or inactive user',
        status: 401,
      });
    }

    req.user = user.toJSON();
    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid or expired token',
      status: 401,
    });
  }
};

const adminMiddleware = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({
      message: 'Admin access required',
      status: 403,
    });
  }

  next();
};

module.exports = { authMiddleware, adminMiddleware };
