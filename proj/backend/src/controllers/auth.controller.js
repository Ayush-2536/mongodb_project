const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { validateUser } = require('../validators/user.validator');

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id || user._id.toString(), email: user.email, role: user.role },
    process.env.JWT_SECRET || 'your_jwt_secret',
    { expiresIn: '7d' }
  );
};

exports.register = async (req, res) => {
  try {
    const { error, value } = validateUser(req.body);
    if (error) {
      return res.status(400).json({
        message: error.details[0].message,
        status: 400,
      });
    }

    const existingUser = await User.findOne({ email: value.email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({
        message: 'Email already registered',
        status: 400,
      });
    }

    const user = await User.create({
      name: value.name,
      email: value.email.toLowerCase(),
      password: value.password,
      role: value.role || 'user',
    });

    const token = generateToken(user);

    res.status(201).json({
      message: 'User registered successfully',
      status: 201,
      token,
      user: user.toJSON(),
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      message: 'Registration failed',
      error: error.message,
      status: 500,
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: 'Email and password required',
        status: 400,
      });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({
        message: 'Invalid credentials',
        status: 401,
      });
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        message: 'Invalid credentials',
        status: 401,
      });
    }

    const token = generateToken(user);

    res.status(200).json({
      message: 'Login successful',
      status: 200,
      token,
      user: user.toJSON(),
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      message: 'Login failed',
      error: error.message,
      status: 500,
    });
  }
};

exports.verifyToken = (req, res) => {
  res.status(200).json({
    message: 'Token is valid',
    status: 200,
    user: req.user,
  });
};

exports.logout = (req, res) => {
  res.status(200).json({
    message: 'Logout successful',
    status: 200,
  });
};
