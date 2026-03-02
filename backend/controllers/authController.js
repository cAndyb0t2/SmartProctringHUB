/**
 * Authentication Controller
 * Handles login, register, and auth-related operations
 */

const jwt = require('jsonwebtoken');
const userService = require('../services/userService');

// Email validation regex (same as previous model)
const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
const collegeEmailRegex = /^[a-zA-Z0-9._-]+@skit\.org\.in$/;

/**
 * Generate JWT Token
 * @param {Object} user - User data
 * @returns {String} - JWT token
 */
const generateToken = (user) => {
    return jwt.sign(
        {
            id: user.email,
            email: user.email,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRE || '7d'
        }
    );
};

/**
 * USER REGISTER
 * POST /api/auth/register
 * Public endpoint - Only students can self-register
 */
exports.register = async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body;

        // ===== VALIDATION =====

        // Check all fields provided
        if (!name || !email || !password || !confirmPassword) {
            return res.status(400).json({
                status: 'error',
                message: 'Please provide all required fields'
            });
        }

        // Check email format
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                status: 'error',
                message: 'Invalid email format'
            });
        }

        // Check college email format (only skit.org.in)
        if (!collegeEmailRegex.test(email)) {
            return res.status(400).json({
                status: 'error',
                message: `Please use valid college email (name@${process.env.COLLEGE_EMAIL_DOMAIN})`
            });
        }

        // Check password strength
        if (password.length < 6) {
            return res.status(400).json({
                status: 'error',
                message: 'Password must be at least 6 characters long'
            });
        }

        // Check if passwords match
        if (password !== confirmPassword) {
            return res.status(400).json({
                status: 'error',
                message: 'Passwords do not match'
            });
        }

        // Check if user already exists
        let user = await userService.findUserByEmail(email);
        if (user) {
            return res.status(409).json({
                status: 'error',
                message: 'Email already registered'
            });
        }

        // ===== CREATE NEW USER =====

        // Only allow students to self-register
        const created = await userService.createUser({
            name: name.trim(),
            email: email.toLowerCase(),
            password,
            role: 'student'
        });

        // Generate token
        const token = generateToken(created);

        // ===== SUCCESS RESPONSE =====

        res.status(201).json({
            status: 'success',
            message: 'Registration successful',
            data: {
                user: {
                    name: created.name,
                    email: created.email,
                    role: created.role,
                    isActive: created.isActive
                },
                token
            }
        });

    } catch (error) {
        console.error('Register Error:', error);
        res.status(500).json({
            status: 'error',
            message: 'Registration failed. Please try again.'
        });
    }
};

/**
 * USER LOGIN
 * POST /api/auth/login
 * Public endpoint - All roles can login
 */
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // ===== VALIDATION =====

        // Check all fields provided
        if (!email || !password) {
            return res.status(400).json({
                status: 'error',
                message: 'Please provide email and password'
            });
        }

        // Check email format
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                status: 'error',
                message: 'Invalid email format'
            });
        }

        // ===== FIND USER =====

        // Find user and include password field
        const user = await userService.findUserByEmail(email.toLowerCase());

        if (!user) {
            return res.status(401).json({
                status: 'error',
                message: 'Invalid email or password'
            });
        }

        // ===== VERIFY PASSWORD =====

        // Compare passwords
        const isPasswordCorrect = await userService.verifyPassword(user, password);

        if (!isPasswordCorrect) {
            return res.status(401).json({
                status: 'error',
                message: 'Invalid email or password'
            });
        }

        // Check if account is active
        if (!user.isActive) {
            return res.status(403).json({
                status: 'error',
                message: 'Account has been deactivated'
            });
        }

        // ===== GENERATE TOKEN =====

        const token = generateToken(user);

        // ===== SUCCESS RESPONSE =====

        res.status(200).json({
            status: 'success',
            message: 'Login successful',
            data: {
                user: {
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    isActive: user.isActive
                },
                token
            }
        });

    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({
            status: 'error',
            message: 'Login failed. Please try again.'
        });
    }
};

/**
 * GET CURRENT USER
 * GET /api/auth/me
 * Protected endpoint - Requires valid JWT
 */
exports.getCurrentUser = async (req, res) => {
    try {
        const user = await userService.findUserByEmail(req.userId);

            if (!user) {
                return res.status(404).json({
                    status: 'error',
                    message: 'User not found'
                });
            }

            res.status(200).json({
                status: 'success',
                data: {
                    user: {
                        name: user.name,
                        email: user.email,
                        role: user.role,
                        isActive: user.isActive
                    }
                }
            });

    } catch (error) {
        console.error('Get User Error:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to fetch user data'
        });
    }
};

/**
 * VERIFY TOKEN
 * GET /api/auth/verify
 * Check if JWT is valid
 */
exports.verifyToken = async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({
                status: 'error',
                message: 'No token provided'
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Get user data by email
        const user = await userService.findUserByEmail(decoded.id);

        if (!user) {
            return res.status(404).json({
                status: 'error',
                message: 'User not found'
            });
        }

        res.status(200).json({
            status: 'success',
            message: 'Token is valid',
            data: {
                user: {
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    isActive: user.isActive
                },
                token
            }
        });

    } catch (error) {
        res.status(401).json({
            status: 'error',
            message: 'Invalid token'
        });
    }
};
