/**
 * Upload Routes
 * /api/upload/*
 * Handles file uploads (CSV for bulk student import)
 */

const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const uploadController = require('../controllers/uploadController');
const { verifyToken, isAdmin } = require('../middleware/authMiddleware');

// ===== MULTER CONFIGURATION =====

// Storage configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, '../uploads');
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        // Generate unique filename
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, 'students-' + uniqueSuffix + '.csv');
    }
});

// File filter - only CSV files
const fileFilter = (req, file, cb) => {
    // Allow only CSV files
    if (file.mimetype === 'text/csv' || file.originalname.endsWith('.csv')) {
        cb(null, true);
    } else {
        cb(new Error('Only CSV files are allowed'), false);
    }
};

// Multer upload instance
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    }
});

// ===== PUBLIC ROUTES =====

/**
 * GET /api/upload/status
 * Check upload capability and requirements
 */
router.get('/status', uploadController.getUploadStatus);

// ===== PROTECTED ROUTES (ADMIN ONLY) =====

/**
 * POST /api/upload/students
 * Upload CSV file with student data
 * Required: JWT token with admin role
 * File format: name,email,password
 */
router.post(
    '/students',
    verifyToken,      // Verify JWT token
    isAdmin,          // Check if admin
    upload.single('file'), // Single file named 'file'
    uploadController.uploadStudents
);

module.exports = router;
