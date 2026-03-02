# Smart Proctoring System - Complete Setup Guide

## 📋 Table of Contents
1. [Installation](#installation)
2. [Backend Setup](#backend-setup)
3. [Frontend Setup](#frontend-setup)
4. [API Documentation](#api-documentation)
5. [CSV Upload Format](#csv-upload-format)
6. [Security Configuration](#security-configuration)

---

## 🚀 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn
- Postman or Thunder Client (for testing)

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

**Packages Installed:**
- `express`: Web framework
- `mongoose`: MongoDB ODM
- `bcryptjs`: Password hashing
- `jsonwebtoken`: JWT authentication
- `multer`: File upload handling
- `csv-parser`: CSV file parsing
- `dotenv`: Environment variables
- `cors`: Cross-origin requests
- `express-validator`: Input validation

### Step 2: Database Setup

**Option A: Local MongoDB**
```bash
# Start MongoDB
mongod
```

**Option B: MongoDB Atlas (Cloud)**
- Create account at https://www.mongodb.com/cloud/atlas
- Create a cluster
- Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/smart_proctoring`

### Step 3: Environment Configuration

Create `.env` file in `backend` directory:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/smart_proctoring

# JWT
JWT_SECRET=your_jwt_secret_key_change_this_12345
JWT_EXPIRE=7d

# Server
PORT=5000
NODE_ENV=development

# Email Validation
COLLEGE_EMAIL_DOMAIN=skit.org.in
```

### Step 4: Start Backend Server

```bash
# Development (with nodemon)
npm run dev

# Production
npm start
```

**Expected Output:**
```
✓ MongoDB Connected: localhost
✓ Server running on http://localhost:5000
✓ Environment: development
✓ CORS enabled for: http://localhost:3000
```

---

## 🎨 Frontend Setup

### Step 1: Update API Configuration

Edit `auth-script.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

Change port if backend runs on different port.

### Step 2: Update CORS Configuration

Edit `backend/server.js`:

```javascript
app.use(cors({
    origin: 'http://localhost:3000', // Change to your frontend URL
    credentials: true,
}));
```

### Step 3: Serve Frontend

**Option A: Live Server (VS Code)**
- Install Live Server extension
- Right-click `index.html` → Open with Live Server

**Option B: Python HTTP Server**
```bash
python -m http.server 3000
```

**Option C: Node.js Static Server**
```bash
npx serve -s ppfull -l 3000
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### 1. User Registration
**Endpoint:** `POST /auth/register`

**Request:**
```json
{
    "name": "John Doe",
    "email": "john.doe@skit.org.in",
    "password": "password123",
    "confirmPassword": "password123"
}
```

**Success Response (201):**
```json
{
    "status": "success",
    "message": "Registration successful",
    "data": {
        "user": {
            "_id": "507f1f77bcf86cd799439011",
            "name": "John Doe",
            "email": "john.doe@skit.org.in",
            "role": "student",
            "isActive": true
        },
        "token": "eyJhbGciOi..."
    }
}
```

**Error Response (400):**
```json
{
    "status": "error",
    "message": "Invalid email format"
}
```

---

### 2. User Login
**Endpoint:** `POST /auth/login`

**Request:**
```json
{
    "email": "john.doe@skit.org.in",
    "password": "password123"
}
```

**Success Response (200):**
```json
{
    "status": "success",
    "message": "Login successful",
    "data": {
        "user": {
            "_id": "507f1f77bcf86cd799439011",
            "name": "John Doe",
            "email": "john.doe@skit.org.in",
            "role": "student",
            "isActive": true
        },
        "token": "eyJhbGciOi..."
    }
}
```

**Error Response (401):**
```json
{
    "status": "error",
    "message": "Invalid email or password"
}
```

---

### 3. Verify Token
**Endpoint:** `GET /auth/verify`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Success Response (200):**
```json
{
    "status": "success",
    "message": "Token is valid",
    "data": {
        "user": { ... },
        "token": "eyJhbGciOi..."
    }
}
```

**Error Response (401):**
```json
{
    "status": "error",
    "message": "Invalid token"
}
```

---

### 4. Get Current User
**Endpoint:** `GET /auth/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Success Response (200):**
```json
{
    "status": "success",
    "data": {
        "user": {
            "_id": "507f1f77bcf86cd799439011",
            "name": "John Doe",
            "email": "john.doe@skit.org.in",
            "role": "student"
        }
    }
}
```

---

### 5. Bulk Student Upload
**Endpoint:** `POST /upload/students`

**Authentication:** Required (Admin only)

**Headers:**
```
Authorization: Bearer <admin_token>
Content-Type: multipart/form-data
```

**Body:**
- Form-data with key `file`
- CSV file containing: name, email, password

**Success Response (201):**
```json
{
    "status": "success",
    "message": "Upload completed. 100 students created.",
    "data": {
        "summary": {
            "totalRows": 102,
            "successCount": 100,
            "failureCount": 2,
            "duplicateCount": 0,
            "errorCount": 2
        }
    }
}
```

**Partial Response (207) - Some failed:**
```json
{
    "status": "partial",
    "message": "Upload completed. 98 students created.",
    "data": {
        "summary": {
            "totalRows": 100,
            "successCount": 98,
            "failureCount": 2,
            "duplicateCount": 0,
            "errorCount": 2
        },
        "duplicates": [
            {
                "email": "duplicate@skit.org.in",
                "message": "Email already registered"
            }
        ],
        "errors": [
            {
                "row": 5,
                "message": "Invalid email format: invalid-email",
                "data": { ... }
            }
        ]
    }
}
```

---

### 6. Get Upload Status
**Endpoint:** `GET /upload/status`

**Success Response:**
```json
{
    "status": "success",
    "data": {
        "uploadEnabled": true,
        "maxFileSize": "5MB",
        "supportedFormats": ["CSV"],
        "csvFormat": {
            "headers": ["name", "email", "password"],
            "example": "John Doe,john.doe@skit.org.in,password123"
        }
    }
}
```

---

### 7. Health Check
**Endpoint:** `GET /api/health`

**Response:**
```json
{
    "status": "success",
    "message": "Server is running",
    "timestamp": "2026-02-06T10:30:00.000Z"
}
```

---

## 📄 CSV Upload Format

### CSV Header
```
name,email,password
```

### Example CSV File
```csv
name,email,password
John Doe,john.doe@skit.org.in,SecurePass123
Jane Smith,jane.smith@skit.org.in,SecurePass456
Raj Kumar,raj.kumar@skit.org.in,SecurePass789
Priya Sharma,priya.sharma@skit.org.in,SecurePass101
```

### Validation Rules
- **Name**: 2-50 characters, required
- **Email**: Must match college format `*.org.in`, unique
- **Password**: Minimum 6 characters, required
- **Duplicates**: Skipped with error message
- **Invalid rows**: Reported with row number and error

### CSV Upload via Postman/Thunder Client

1. **Method:** POST
2. **URL:** `http://localhost:5000/api/upload/students`
3. **Headers:**
   ```
   Authorization: Bearer <admin_token>
   ```
4. **Body:** 
   - Type: `form-data`
   - Key: `file`
   - Value: Select CSV file
5. **Send**

---

## 🔐 Security Configuration

### JWT Secret
In production, use a strong, random secret:

```bash
# Generate secure secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Update `.env`:
```env
JWT_SECRET=your_generated_secret_here
```

### Password Requirements
- Minimum 6 characters
- Auto-hashed using bcryptjs (10 salt rounds)

### College Email Validation
Only emails ending with `@skit.org.in` are accepted:

```javascript
const collegeEmailRegex = /^[a-zA-Z0-9._-]+@skit\.org\.in$/;
```

### CORS Configuration
Update allowed origins:

```javascript
app.use(cors({
    origin: [
        'http://localhost:3000',
        'http://localhost:5000',
        'https://yourdomain.com'
    ],
    credentials: true,
}));
```

### Error Handling
Production errors are hidden from frontend:

```javascript
// Development
message: err.message

// Production
message: 'Internal server error'
```

---

## 🧪 Testing with Thunder Client

### 1. Register Student
```
POST http://localhost:5000/api/auth/register

{
    "name": "Test Student",
    "email": "test.student@skit.org.in",
    "password": "password123",
    "confirmPassword": "password123"
}
```

### 2. Login
```
POST http://localhost:5000/api/auth/login

{
    "email": "test.student@skit.org.in",
    "password": "password123"
}
```

Copy the token from response.

### 3. Get Current User (Protected)
```
GET http://localhost:5000/api/auth/me

Header:
Authorization: Bearer <paste_token_here>
```

### 4. Upload CSV (Admin)
```
POST http://localhost:5000/api/upload/students

Header:
Authorization: Bearer <admin_token>

Body (form-data):
file: select students.csv
```

---

## 📁 Folder Structure

```
VAC/
├── backend/
│   ├── config/           # Configuration files
│   ├── controllers/       # Business logic
│   │   ├── authController.js
│   │   └── uploadController.js
│   ├── middleware/        # Custom middleware
│   │   └── authMiddleware.js
│   ├── models/           # Database models
│   │   └── User.js
│   ├── routes/           # API routes
│   │   ├── authRoutes.js
│   │   └── uploadRoutes.js
│   ├── uploads/          # Uploaded CSV files (temp)
│   ├── .env              # Environment variables
│   ├── package.json
│   └── server.js         # Main server file
│
├── ppfull/
│   ├── index.html        # Main HTML (updated with error divs)
│   ├── auth-script.js    # New auth script (no alerts)
│   ├── script.js         # Old script (keep as backup)
│   ├── style.css         # Styling
│   ├── logo.png
│   └── pics/             # Images
│
└── README.md
```

---

## 🎯 Next Steps

1. **Create Admin Account**
   - Access MongoDB directly
   - Insert admin document with role='admin'

2. **Setup Email Notifications**
   - Install: `npm install nodemailer`
   - Create mailing service

3. **Add Dashboard Features**
   - Exam management
   - Student monitoring
   - Report generation

4. **Implement Proctoring**
   - Camera access
   - Screen capture
   - Activity monitoring

---

## ❓ Troubleshooting

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:** Update `origin` in server.js CORS config

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
```
**Solution:** Ensure MongoDB is running or update connection string

### Token Expired
```
Token has expired. Please login again.
```
**Solution:** Update JWT_EXPIRE in .env or login again

### CSV Upload Fails
```
Only CSV files are allowed
```
**Solution:** Ensure file is `.csv` type and properly formatted

---

## 📞 Support

For issues, check:
1. Browser console for errors
2. Server console for backend errors
3. MongoDB logs
4. CORS configuration
5. JWT secret configuration

