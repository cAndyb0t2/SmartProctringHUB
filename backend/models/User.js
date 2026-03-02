/**
 * User Model
 * Stores user information with role-based access
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Please provide a name'],
            trim: true,
            minlength: 2,
            maxlength: 50
        },
        email: {
            type: String,
            required: [true, 'Please provide an email'],
            unique: true,
            lowercase: true,
            match: [
                /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
                'Please provide a valid email'
            ]
        },
        password: {
            type: String,
            required: [true, 'Please provide a password'],
            minlength: 6,
            select: false // Don't return password by default
        },
        role: {
            type: String,
            enum: ['student', 'proctor', 'admin'],
            default: 'student'
        },
        isActive: {
            type: Boolean,
            default: true
        },
        createdAt: {
            type: Date,
            default: Date.now
        },
        updatedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

// ===== MIDDLEWARE HOOKS =====

// Hash password before saving (only if modified)
userSchema.pre('save', async function(next) {
    // Only hash if password is new or modified
    if (!this.isModified('password')) {
        return next();
    }

    try {
        // Generate salt
        const salt = await bcrypt.genSalt(10);
        // Hash password
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (error) {
        next(error);
    }
});

// ===== INSTANCE METHODS =====

/**
 * Compare provided password with hashed password
 * @param {String} enteredPassword - Password entered by user
 * @returns {Promise<Boolean>} - True if passwords match
 */
userSchema.methods.comparePassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

/**
 * Get user data without sensitive information
 * @returns {Object} - User object without password
 */
userSchema.methods.toJSON = function() {
    const obj = this.toObject();
    delete obj.password; // Don't include password in responses
    delete obj.__v;
    return obj;
};

// ===== STATIC METHODS =====

/**
 * Validate email format
 * @param {String} email - Email to validate
 * @returns {Boolean} - True if valid
 */
userSchema.statics.isValidEmail = function(email) {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return emailRegex.test(email);
};

/**
 * Validate college email format: name.branch@skit.org.in
 * @param {String} email - Email to validate
 * @returns {Boolean} - True if valid college email
 */
userSchema.statics.isValidCollegeEmail = function(email) {
    const collegeEmailRegex = /^[a-zA-Z0-9._-]+@skit\.org\.in$/;
    return collegeEmailRegex.test(email);
};

// Compound index for better query performance
userSchema.index({ email: 1, role: 1 });

const User = mongoose.model('User', userSchema);

module.exports = User;
