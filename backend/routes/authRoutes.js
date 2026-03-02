/**
 * Authentication Routes
 * /api/auth/*
 */

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { verifyToken } = require('../middleware/authMiddleware');

// ===== PUBLIC ROUTES =====

/**
 * POST /api/auth/register
 * Register new student account
 */
router.post('/register', authController.register);

/**
 * POST /api/auth/login
 * Login with email and password
 */
router.post('/login', authController.login);

/**
 * GET /api/auth/verify
 * Verify JWT token validity
 */
router.get('/verify', authController.verifyToken);

// ===== PROTECTED ROUTES =====

/**
 * GET /api/auth/me
 * Get current user data (requires valid token)
 */
router.get('/me', verifyToken, authController.getCurrentUser);

module.exports = router;
