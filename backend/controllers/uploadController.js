/**
 * Upload Controller
 * Handles CSV file uploads for bulk student import
 */

const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const userService = require('../services/userService');

const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
const collegeEmailRegex = /^[a-zA-Z0-9._-]+@skit\.org\.in$/;

/**
 * BULK STUDENT UPLOAD
 * POST /api/upload/students
 * Admin only - Upload CSV file with student data
 * CSV Format: name,email,password
 */
exports.uploadStudents = async (req, res) => {
    try {
        // ===== VALIDATION =====

        // Check file exists
        if (!req.file) {
            return res.status(400).json({
                status: 'error',
                message: 'Please upload a CSV file'
            });
        }

        // Check file type
        if (req.file.mimetype !== 'text/csv') {
            // Delete uploaded file
            fs.unlinkSync(req.file.path);

            return res.status(400).json({
                status: 'error',
                message: 'Please upload a valid CSV file'
            });
        }

        // ===== PARSE CSV =====

        const filePath = req.file.path;
        const results = [];
        const errors = [];
        const duplicates = [];
        let successCount = 0;
        let failureCount = 0;

        // Read CSV file
        fs.createReadStream(filePath)
            .pipe(csv())
            .on('data', (row) => {
                results.push(row);
            })
            .on('end', async () => {
                try {
                    // Process each row
                    for (let i = 0; i < results.length; i++) {
                        const row = results[i];
                        const rowNumber = i + 2; // +2 because of header and 1-based indexing

                        // ===== VALIDATE ROW DATA =====

                        // Check required fields
                        if (!row.name || !row.email || !row.password) {
                            errors.push({
                                row: rowNumber,
                                message: 'Missing required fields (name, email, password)',
                                data: row
                            });
                            failureCount++;
                            continue;
                        }

                        // Validate email format
                        if (!emailRegex.test(row.email)) {
                            errors.push({
                                row: rowNumber,
                                message: `Invalid email format: ${row.email}`,
                                data: row
                            });
                            failureCount++;
                            continue;
                        }

                        // Validate college email format
                        if (!collegeEmailRegex.test(row.email)) {
                            errors.push({
                                row: rowNumber,
                                message: `Invalid college email format: ${row.email} (must be *.org.in)`,
                                data: row
                            });
                            failureCount++;
                            continue;
                        }

                        // Validate password
                        if (row.password.length < 6) {
                            errors.push({
                                row: rowNumber,
                                message: `Password too short (min 6 characters): ${row.email}`,
                                data: row
                            });
                            failureCount++;
                            continue;
                        }

                        // ===== CHECK DUPLICATES =====

                        // Check if email already exists in Google Sheet
                        const existingUser = await userService.findUserByEmail(row.email.toLowerCase());

                        if (existingUser) {
                            duplicates.push({
                                email: row.email,
                                message: 'Email already registered'
                            });
                            failureCount++;
                            continue;
                        }

                        // Check for duplicates within CSV
                        const isDuplicateInCSV = results
                            .slice(0, i)
                            .some(r => r.email.toLowerCase() === row.email.toLowerCase());

                        if (isDuplicateInCSV) {
                            duplicates.push({
                                email: row.email,
                                message: 'Duplicate email in CSV file'
                            });
                            failureCount++;
                            continue;
                        }

                        // ===== CREATE USER =====

                        try {
                            await userService.createUser({
                                name: row.name,
                                email: row.email.toLowerCase(),
                                password: row.password,
                                role: 'student'
                            });
                            successCount++;

                        } catch (err) {
                            errors.push({
                                row: rowNumber,
                                message: `Storage error: ${err.message}`,
                                data: row
                            });
                            failureCount++;
                        }
                    }

                    // ===== DELETE UPLOADED FILE =====
                    fs.unlinkSync(filePath);

                    // ===== RESPONSE =====

                    const hasErrors = errors.length > 0 || duplicates.length > 0;

                    res.status(hasErrors ? 207 : 201).json({
                        status: hasErrors ? 'partial' : 'success',
                        message: `Upload completed. ${successCount} students created.`,
                        data: {
                            summary: {
                                totalRows: results.length,
                                successCount,
                                failureCount,
                                duplicateCount: duplicates.length,
                                errorCount: errors.length
                            },
                            ...(duplicates.length > 0 && { duplicates }),
                            ...(errors.length > 0 && { errors })
                        }
                    });

                } catch (error) {
                    // Delete file on error
                    if (fs.existsSync(filePath)) {
                        fs.unlinkSync(filePath);
                    }

                    console.error('CSV Processing Error:', error);
                    res.status(500).json({
                        status: 'error',
                        message: 'Failed to process CSV file'
                    });
                }
            })
            .on('error', (error) => {
                // Delete file on error
                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                }

                console.error('CSV Parse Error:', error);
                res.status(400).json({
                    status: 'error',
                    message: 'Failed to parse CSV file. Ensure proper formatting.'
                });
            });

    } catch (error) {
        console.error('Upload Error:', error);
        res.status(500).json({
            status: 'error',
            message: 'File upload failed'
        });
    }
};

/**
 * GET UPLOAD STATUS
 * GET /api/upload/status
 * Check server upload capability
 */
exports.getUploadStatus = async (req, res) => {
    try {
        const uploadDir = path.join(__dirname, '../uploads');

        res.status(200).json({
            status: 'success',
            data: {
                uploadEnabled: true,
                maxFileSize: '5MB',
                supportedFormats: ['CSV'],
                uploadDir: uploadDir,
                csvFormat: {
                    headers: ['name', 'email', 'password'],
                    example: 'John Doe,john.doe@skit.org.in,password123'
                }
            }
        });

    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Failed to get upload status'
        });
    }
};
