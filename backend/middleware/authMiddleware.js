/**
 * Authentication Middleware
 * Verifies JWT tokens and role-based access
 */

const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * Verify JWT Token Middleware
 * Decodes JWT and checks if valid
 */
const verifyToken = async (req, res, next) => {
    try {
        // Get token from headers
        const token = req.headers.authorization?.split(' ')[1]; // Bearer <token>

        // Check if token exists
        if (!token) {
            return res.status(401).json({
                status: 'error',
                message: 'No token provided. Authorization denied.'
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach user info to request
        req.user = decoded;
        req.userId = decoded.id;
        req.userRole = decoded.role;

        next();
    } catch (error) {
        // Handle token errors
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                status: 'error',
                message: 'Token has expired. Please login again.'
            });
        }

        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({
                status: 'error',
                message: 'Invalid token. Authorization denied.'
            });
        }

        res.status(401).json({
            status: 'error',
            message: 'Authentication failed'
        });
    }
};

/**
 * Check if user is Admin
 * Must be used after verifyToken middleware
 */
const isAdmin = async (req, res, next) => {
    try {
        // Check if user role is admin
        if (req.userRole !== 'admin') {
            return res.status(403).json({
                status: 'error',
                message: 'Access denied. Admin privileges required.'
            });
        }

        next();
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Authorization check failed'
        });
    }
};

/**
 * Check if user is Proctor
 * Must be used after verifyToken middleware
 */
const isProctor = async (req, res, next) => {
    try {
        if (req.userRole !== 'proctor') {
            return res.status(403).json({
                status: 'error',
                message: 'Access denied. Proctor privileges required.'
            });
        }

        next();
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Authorization check failed'
        });
    }
};

/**
 * Check if user is Student
 * Must be used after verifyToken middleware
 */
const isStudent = async (req, res, next) => {
    try {
        if (req.userRole !== 'student') {
            return res.status(403).json({
                status: 'error',
                message: 'Access denied. Student account required.'
            });
        }

        next();
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Authorization check failed'
        });
    }
};

/**
 * Check if user is Admin or Proctor
 * Must be used after verifyToken middleware
 */
const isAdminOrProctor = async (req, res, next) => {
    try {
        if (req.userRole !== 'admin' && req.userRole !== 'proctor') {
            return res.status(403).json({
                status: 'error',
                message: 'Access denied. Admin or Proctor privileges required.'
            });
        }

        next();
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Authorization check failed'
        });
    }
};

module.exports = {
    verifyToken,
    isAdmin,
    isProctor,
    isStudent,
    isAdminOrProctor
};
