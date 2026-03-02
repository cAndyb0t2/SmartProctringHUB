# API Testing Guide - Thunder Client / Postman

## 🧪 Complete API Testing Walkthrough

This guide provides step-by-step instructions for testing all endpoints using Thunder Client or Postman.

---

## 📋 Prerequisites

- Backend running: `npm run dev` on port 5000
- MongoDB running locally or via Atlas
- Thunder Client or Postman installed
- College email: `*.skit.org.in` format

---

## 🏥 Health Check

### Test Server is Running

**Request:**
```http
GET http://localhost:5000/api/health
```

**Expected Response (200):**
```json
{
    "status": "success",
    "message": "Server is running",
    "timestamp": "2026-02-06T10:30:00.000Z"
}
```

---

## 👤 Authentication Endpoints

### 1️⃣ Register - Create Student Account

**Endpoint:** POST `/auth/register`

**URL:** `http://localhost:5000/api/auth/register`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
    "name": "John Doe",
    "email": "john.doe@skit.org.in",
    "password": "SecurePass123",
    "confirmPassword": "SecurePass123"
}
```

**Test Cases:**

#### ✅ Success (201)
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
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjUwN2YxZjc3YmNmODZjZDc5OTQzOTAxMSIsImVtYWlsIjoiam9obi5kb2VAc2tpdC5vcmcuaW4iLCJyb2xlIjoic3R1ZGVudCIsImlhdCI6MTcwOTkwNDAwMCwiZXhwIjoxNzEwNTA5MDAwfQ.signature"
    }
}
```

#### ❌ Error - Missing Fields (400)
Try without `confirmPassword`:
```json
{
    "status": "error",
    "message": "Please provide all required fields"
}
```

#### ❌ Error - Invalid Email (400)
Try email: `invalid.email@gmail.com`
```json
{
    "status": "error",
    "message": "Please use valid college email (name@skit.org.in)"
}
```

#### ❌ Error - Password Too Short (400)
Try password: `123` (less than 6 chars)
```json
{
    "status": "error",
    "message": "Password must be at least 6 characters long"
}
```

#### ❌ Error - Passwords Don't Match (400)
```json
{
    "status": "error",
    "message": "Passwords do not match"
}
```

#### ❌ Error - Duplicate Email (409)
Try registering with same email twice:
```json
{
    "status": "error",
    "message": "Email already registered"
}
```

---

### 2️⃣ Login - Authenticate User

**Endpoint:** POST `/auth/login`

**URL:** `http://localhost:5000/api/auth/login`

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
    "email": "john.doe@skit.org.in",
    "password": "SecurePass123"
}
```

**Test Cases:**

#### ✅ Success (200)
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
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
}
```

#### ❌ Error - Missing Fields (400)
```json
{
    "status": "error",
    "message": "Please provide email and password"
}
```

#### ❌ Error - Invalid Credentials (401)
```json
{
    "status": "error",
    "message": "Invalid email or password"
}
```

**📌 Tip:** Save the token from response - you'll need it for protected endpoints!

---

### 3️⃣ Verify Token

**Endpoint:** GET `/auth/verify`

**URL:** `http://localhost:5000/api/auth/verify`

**Headers:**
```
Authorization: Bearer <token_from_login>
Content-Type: application/json
```

**Example:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (200):**
```json
{
    "status": "success",
    "message": "Token is valid",
    "data": {
        "user": {
            "_id": "507f1f77bcf86cd799439011",
            "name": "John Doe",
            "email": "john.doe@skit.org.in",
            "role": "student"
        },
        "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
}
```

#### ❌ Error - No Token (401)
```json
{
    "status": "error",
    "message": "No token provided. Authorization denied."
}
```

#### ❌ Error - Invalid Token (401)
```json
{
    "status": "error",
    "message": "Invalid token. Authorization denied."
}
```

---

### 4️⃣ Get Current User

**Endpoint:** GET `/auth/me`

**URL:** `http://localhost:5000/api/auth/me`

**Headers:**
```
Authorization: Bearer <student_token>
Content-Type: application/json
```

**Response (200):**
```json
{
    "status": "success",
    "data": {
        "user": {
            "_id": "507f1f77bcf86cd799439011",
            "name": "John Doe",
            "email": "john.doe@skit.org.in",
            "role": "student",
            "isActive": true,
            "createdAt": "2026-02-06T10:30:00.000Z",
            "updatedAt": "2026-02-06T10:30:00.000Z"
        }
    }
}
```

---

## 📤 Upload Endpoints

### 5️⃣ Get Upload Status

**Endpoint:** GET `/upload/status`

**URL:** `http://localhost:5000/api/upload/status`

**No authentication required**

**Response (200):**
```json
{
    "status": "success",
    "data": {
        "uploadEnabled": true,
        "maxFileSize": "5MB",
        "supportedFormats": ["CSV"],
        "uploadDir": "C:\\VAC\\backend\\uploads",
        "csvFormat": {
            "headers": ["name", "email", "password"],
            "example": "John Doe,john.doe@skit.org.in,password123"
        }
    }
}
```

---

### 6️⃣ Bulk Upload Students (Admin Only)

**Endpoint:** POST `/upload/students`

**URL:** `http://localhost:5000/api/upload/students`

**Authentication:** ⚠️ ADMIN TOKEN REQUIRED

**Headers:**
```
Authorization: Bearer <admin_token>
Content-Type: multipart/form-data
```

**Step 1: Create Admin in MongoDB**

```javascript
// Connect to MongoDB and run:
db.users.insertOne({
    "name": "Admin User",
    "email": "admin@skit.org.in",
    "password": "$2a$10$...", // Bcryptjs hashed password
    "role": "admin",
    "isActive": true,
    "createdAt": new Date(),
    "updatedAt": new Date()
})
```

Or use Postman/Thunder Client's "Register" to create, then update role in MongoDB.

**Step 2: Login as Admin**

```http
POST http://localhost:5000/api/auth/login

{
    "email": "admin@skit.org.in",
    "password": "password123"
}
```

Save the admin token.

**Step 3: Create CSV File**

Create `students.csv`:
```csv
name,email,password
Raj Kumar,raj.kumar@skit.org.in,RajPass123
Priya Sharma,priya.sharma@skit.org.in,PriyaPass456
```

**Step 4: Upload in Thunder Client**

1. Method: POST
2. URL: `http://localhost:5000/api/upload/students`
3. Headers: `Authorization: Bearer <admin_token>`
4. Body: `form-data`
5. Key: `file` | Value: Select `students.csv`
6. Click Send

**Response - Success (201):**
```json
{
    "status": "success",
    "message": "Upload completed. 2 students created.",
    "data": {
        "summary": {
            "totalRows": 2,
            "successCount": 2,
            "failureCount": 0,
            "duplicateCount": 0,
            "errorCount": 0
        }
    }
}
```

**Response - Partial Success (207):**
```json
{
    "status": "partial",
    "message": "Upload completed. 1 students created.",
    "data": {
        "summary": {
            "totalRows": 2,
            "successCount": 1,
            "failureCount": 1,
            "duplicateCount": 0,
            "errorCount": 1
        },
        "errors": [
            {
                "row": 2,
                "message": "Invalid email format: invalid",
                "data": {
                    "name": "Bad Student",
                    "email": "invalid",
                    "password": "Pass123"
                }
            }
        ]
    }
}
```

#### ❌ Error - No File (400)
```json
{
    "status": "error",
    "message": "Please upload a CSV file"
}
```

#### ❌ Error - Wrong File Type (400)
```json
{
    "status": "error",
    "message": "Please upload a valid CSV file"
}
```

#### ❌ Error - Not Admin (403)
```json
{
    "status": "error",
    "message": "Access denied. Admin privileges required."
}
```

#### ❌ Error - No Token (401)
```json
{
    "status": "error",
    "message": "No token provided. Authorization denied."
}
```

---

## 🧪 Testing Workflow

### Complete Flow Test

#### Phase 1: Register Students
```
1. POST /auth/register (Student 1)
   ✓ Get token 1
   
2. POST /auth/register (Student 2)
   ✓ Get token 2
   
3. POST /auth/register
   Name: Admin User
   Email: admin@skit.org.in
   Password: AdminPass123
   ✓ Get admin token
```

#### Phase 2: Update Admin Role
```
// In MongoDB Atlas or MongoDB Compass
db.users.updateOne(
    { email: "admin@skit.org.in" },
    { $set: { role: "admin" } }
)
```

#### Phase 3: Verify Tokens
```
1. GET /auth/verify (with token 1)
   ✓ Should show student role
   
2. GET /auth/verify (with admin token)
   ✓ Should show admin role
```

#### Phase 4: Get User Info
```
1. GET /auth/me (with token 1)
   ✓ Should show student details
   
2. GET /auth/me (with admin token)
   ✓ Should show admin details
```

#### Phase 5: Bulk Upload
```
1. Create students.csv (3 students)

2. POST /upload/students
   Headers: Authorization: Bearer <admin_token>
   Body: form-data, file: students.csv
   ✓ Should create 3 students
```

#### Phase 6: Verify Uploaded Students
```
1. Login with uploaded student credentials
   Email: one.of.uploaded@skit.org.in
   Password: (the CSV password)
   ✓ Should login successfully
   
2. GET /auth/me (with new token)
   ✓ Should show uploaded student data
```

---

## 📊 Thunder Client Collection Example

### Import This JSON

```json
{
    "info": {
        "name": "Smart Proctoring API",
        "description": "Complete API test collection"
    },
    "requests": [
        {
            "name": "Health Check",
            "method": "GET",
            "url": "http://localhost:5000/api/health"
        },
        {
            "name": "Register Student",
            "method": "POST",
            "url": "http://localhost:5000/api/auth/register",
            "headers": {
                "Content-Type": "application/json"
            },
            "body": {
                "name": "Test Student",
                "email": "test.student@skit.org.in",
                "password": "TestPass123",
                "confirmPassword": "TestPass123"
            }
        },
        {
            "name": "Login",
            "method": "POST",
            "url": "http://localhost:5000/api/auth/login",
            "headers": {
                "Content-Type": "application/json"
            },
            "body": {
                "email": "test.student@skit.org.in",
                "password": "TestPass123"
            }
        },
        {
            "name": "Get Current User",
            "method": "GET",
            "url": "http://localhost:5000/api/auth/me",
            "headers": {
                "Authorization": "Bearer {{token}}"
            }
        },
        {
            "name": "Upload Students",
            "method": "POST",
            "url": "http://localhost:5000/api/upload/students",
            "headers": {
                "Authorization": "Bearer {{admin_token}}"
            },
            "body": "form-data",
            "formData": {
                "file": "@students.csv"
            }
        }
    ]
}
```

---

## 🐛 Debugging Tips

### Check Token Expiry
```json
// Decode JWT at jwt.io to see expiration
{
    "iat": 1234567890,  // Issued at
    "exp": 1234554290   // Expiration
}
```

### Check MongoDB Data
```javascript
// MongoDB Compass or Atlas UI
db.users.find({ role: "admin" })
```

### Monitor Server Logs
```bash
# Terminal where backend is running
npm run dev

# Look for:
✓ MongoDB Connected: localhost
✓ User registered: email
✓ User logged in: email
✓ CSV processing: students
```

### Test CORS Issue
```
Headers tab in Thunder Client:
- Check 'Content-Type' is set
- Authorization format: "Bearer <token>"
- Not "Bearer: <token>" (wrong!)
```

---

## ✅ Checklist for Complete Testing

- [ ] Health check returns 200
- [ ] Register creates student successfully
- [ ] Register rejects invalid email
- [ ] Register rejects short password
- [ ] Login works with correct credentials
- [ ] Login fails with wrong password
- [ ] Verify token confirms validity
- [ ] Get user data returns correct info
- [ ] Admin created and role updated
- [ ] CSV upload works with valid file
- [ ] CSV upload rejects non-CSV files
- [ ] CSV upload creates bulk students
- [ ] CSV upload reports error rows
- [ ] Uploaded students can login
- [ ] Protected routes reject non-admin

