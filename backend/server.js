const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
require('dotenv').config();
const { v4: uuidv4 } = require('uuid');

// Create Express app
const app = express();
const PORT = process.env.PORT || 8001;

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(cors({
  origin: process.env.CORS_ORIGINS || '*',
  credentials: true
}));

// MongoDB Connection
const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'test_database';

mongoose.connect(`${MONGO_URL}/${DB_NAME}`, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// JWT Configuration
const SECRET_KEY = process.env.SECRET_KEY || 'your-secret-key-change-in-production-sae-2025';
const ALGORITHM = 'HS256';
const ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24; // 24 hours

// User Schema
const userSchema = new mongoose.Schema({
  id: { type: String, default: uuidv4, unique: true },
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password_hash: { type: String, required: true },
  avatar: { type: String, default: null },
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
}, { collection: 'users' });

const User = mongoose.model('User', userSchema);

// Utility Functions
const hashPassword = async (password) => {
  return await bcrypt.hash(password, 10);
};

const verifyPassword = async (plainPassword, hashedPassword) => {
  return await bcrypt.compare(plainPassword, hashedPassword);
};

const createAccessToken = (data) => {
  const expiresIn = ACCESS_TOKEN_EXPIRE_MINUTES * 60; // in seconds
  return jwt.sign(data, SECRET_KEY, { algorithm: ALGORITHM, expiresIn });
};

const decodeToken = (token) => {
  try {
    return jwt.verify(token, SECRET_KEY, { algorithms: [ALGORITHM] });
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      throw { status: 401, message: 'Token has expired' };
    }
    throw { status: 401, message: 'Could not validate credentials' };
  }
};

// Middleware for authentication
const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ detail: 'Authorization header missing or invalid' });
    }

    const token = authHeader.split(' ')[1];
    const payload = decodeToken(token);
    const userId = payload.sub;

    if (!userId) {
      return res.status(401).json({ detail: 'Could not validate credentials' });
    }

    const user = await User.findOne({ id: userId }).select('-_id -__v');
    if (!user) {
      return res.status(401).json({ detail: 'User not found' });
    }

    req.currentUser = user;
    next();
  } catch (error) {
    return res.status(error.status || 401).json({ detail: error.message || 'Authentication failed' });
  }
};

// Routes

// Root endpoint
app.get('/api/', (req, res) => {
  res.json({ message: 'SAE API - Sistema de Autenticación Educativa' });
});

// Register endpoint
app.post('/api/auth/register', [
  body('username').isLength({ min: 3, max: 50 }).withMessage('Username must be between 3 and 50 characters'),
  body('email').isEmail().withMessage('Invalid email format'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ detail: errors.array()[0].msg });
    }

    const { username, email, password } = req.body;

    // Check if email already exists
    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ detail: 'Email already registered' });
    }

    // Check if username already exists
    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      return res.status(400).json({ detail: 'Username already taken' });
    }

    // Create new user
    const passwordHash = await hashPassword(password);
    const newUser = new User({
      id: uuidv4(),
      username,
      email,
      password_hash: passwordHash
    });

    await newUser.save();

    // Return user without password
    const userResponse = {
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
      avatar: newUser.avatar,
      created_at: newUser.created_at,
      updated_at: newUser.updated_at
    };

    res.status(201).json(userResponse);
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ detail: 'Internal server error' });
  }
});

// Login endpoint
app.post('/api/auth/login', [
  body('email').isEmail().withMessage('Invalid email format'),
  body('password').exists().withMessage('Password is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ detail: errors.array()[0].msg });
    }

    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ detail: 'Incorrect email or password' });
    }

    // Verify password
    const isValidPassword = await verifyPassword(password, user.password_hash);
    if (!isValidPassword) {
      return res.status(401).json({ detail: 'Incorrect email or password' });
    }

    // Create access token
    const accessToken = createAccessToken({ sub: user.id });

    res.json({
      access_token: accessToken,
      token_type: 'bearer',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        avatar: user.avatar
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ detail: 'Internal server error' });
  }
});

// Verify token endpoint
app.get('/api/auth/verify', authenticate, (req, res) => {
  const user = req.currentUser;
  res.json({
    id: user.id,
    username: user.username,
    email: user.email,
    avatar: user.avatar,
    created_at: user.created_at,
    updated_at: user.updated_at
  });
});

// Get profile endpoint
app.get('/api/auth/profile', authenticate, (req, res) => {
  const user = req.currentUser;
  res.json({
    id: user.id,
    username: user.username,
    email: user.email,
    avatar: user.avatar,
    created_at: user.created_at,
    updated_at: user.updated_at
  });
});

// Update profile endpoint
app.put('/api/auth/profile', authenticate, [
  body('username').optional().isLength({ min: 3, max: 50 }).withMessage('Username must be between 3 and 50 characters'),
  body('email').optional().isEmail().withMessage('Invalid email format')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ detail: errors.array()[0].msg });
    }

    const { username, email } = req.body;
    const currentUser = req.currentUser;
    const updateData = {};

    if (username) {
      // Check if username is taken by another user
      const existingUsername = await User.findOne({ 
        username, 
        id: { $ne: currentUser.id } 
      });
      if (existingUsername) {
        return res.status(400).json({ detail: 'Username already taken' });
      }
      updateData.username = username;
    }

    if (email) {
      // Check if email is taken by another user
      const existingEmail = await User.findOne({ 
        email, 
        id: { $ne: currentUser.id } 
      });
      if (existingEmail) {
        return res.status(400).json({ detail: 'Email already registered' });
      }
      updateData.email = email;
    }

    if (Object.keys(updateData).length > 0) {
      updateData.updated_at = new Date();
      await User.updateOne({ id: currentUser.id }, { $set: updateData });
    }

    // Get updated user
    const updatedUser = await User.findOne({ id: currentUser.id }).select('-_id -__v');

    res.json({
      id: updatedUser.id,
      username: updatedUser.username,
      email: updatedUser.email,
      avatar: updatedUser.avatar,
      created_at: updatedUser.created_at,
      updated_at: updatedUser.updated_at
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ detail: 'Internal server error' });
  }
});

// Update password endpoint
app.put('/api/auth/password', authenticate, [
  body('current_password').exists().withMessage('Current password is required'),
  body('new_password').isLength({ min: 6 }).withMessage('New password must be at least 6 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ detail: errors.array()[0].msg });
    }

    const { current_password, new_password } = req.body;
    const currentUser = req.currentUser;

    // Verify current password
    const isValidPassword = await verifyPassword(current_password, currentUser.password_hash);
    if (!isValidPassword) {
      return res.status(400).json({ detail: 'Current password is incorrect' });
    }

    // Update password
    const newPasswordHash = await hashPassword(new_password);
    await User.updateOne(
      { id: currentUser.id },
      { 
        $set: { 
          password_hash: newPasswordHash,
          updated_at: new Date()
        } 
      }
    );

    res.json({ message: 'Password updated successfully' });
  } catch (error) {
    console.error('Update password error:', error);
    res.status(500).json({ detail: 'Internal server error' });
  }
});

// Update avatar endpoint
app.put('/api/auth/avatar', authenticate, [
  body('avatar').exists().withMessage('Avatar data is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ detail: errors.array()[0].msg });
    }

    const { avatar } = req.body;
    const currentUser = req.currentUser;

    // Update avatar
    await User.updateOne(
      { id: currentUser.id },
      { 
        $set: { 
          avatar,
          updated_at: new Date()
        } 
      }
    );

    res.json({ 
      message: 'Avatar updated successfully',
      avatar 
    });
  } catch (error) {
    console.error('Update avatar error:', error);
    res.status(500).json({ detail: 'Internal server error' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ detail: 'Internal server error' });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
  console.log(`📊 Database: ${DB_NAME}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  mongoose.connection.close();
  process.exit(0);
});
