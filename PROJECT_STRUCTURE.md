# Project Folder Structure & Architecture

## 📁 Complete Directory Structure

```
VAC/
│
├── backend/                          # Node.js/Express Backend
│   │
│   ├── config/                       # Configuration files
│   │   ├── database.js              # MongoDB connection
│   │   └── constants.js             # App constants
│   │
│   ├── controllers/                  # Business Logic Layer
│   │   ├── authController.js        # Auth logic (login, register)
│   │   └── uploadController.js      # CSV upload logic
│   │
│   ├── middleware/                   # Custom Middleware
│   │   └── authMiddleware.js        # JWT verify, role checks
│   │
│   ├── models/                       # Database Models
│   │   └── User.js                  # User schema
│   │
│   ├── routes/                       # API Routes
│   │   ├── authRoutes.js            # Auth endpoints
│   │   └── uploadRoutes.js          # Upload endpoints
│   │
│   ├── uploads/                      # Temporary CSV uploads
│   │   └── .gitkeep                 # (CSV files deleted after processing)
│   │
│   ├── samples/                      # Example files
│   │   └── students.csv             # Sample CSV for bulk upload
│   │
│   ├── .env                         # Environment variables
│   ├── .env.example                 # Example env template
│   ├── .gitignore                   # Git ignore rules
│   ├── package.json                 # Dependencies
│   ├── package-lock.json            # Dependency lock
│   ├── server.js                    # Main server file
│   │
│   ├── CSV_UPLOAD_GUIDE.md          # CSV upload documentation
│   ├── SETUP_GUIDE.md               # Backend setup guide
│   └── README.md                    # Backend README
│
├── ppfull/                          # Frontend Application
│   │
│   ├── index.html                   # Main HTML (updated with error divs)
│   ├── script.js                    # Old script (backup)
│   ├── auth-script.js               # New auth script (NO alerts)
│   ├── style.css                    # Styling
│   │
│   ├── pics/                        # Images folder
│   │   ├── j1.png
│   │   ├── j2.png
│   │   └── j3.png
│   │
│   ├── logo.png                     # College logo
│   ├── image.png                    # Login carousel images
│   ├── img2.png
│   ├── clgB.png
│   │
│   ├── FRONTEND_IMPLEMENTATION.md   # Frontend documentation
│   ├── QUICK_REFERENCE.md
│   └── USER_GUIDE.md
│
├── funComp/                         # Alternative implementation
│   └── (Similar structure)
│
├── ppweb/                           # Another implementation
│   └── (Similar structure)
│
├── Images/                          # Shared images
│
└── README.md                        # Main project README
```

---

## 🏗️ Architecture Layers

### Backend Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      Frontend (Browser)                  │
└────────────────────────┬────────────────────────────────┘
                         │ HTTP/REST
                         ▼
┌─────────────────────────────────────────────────────────┐
│                    Express Server (5000)                 │
├─────────────────────────────────────────────────────────┤
│  Routes Layer                                            │
│  ├── authRoutes.js      (login, register, verify)      │
│  └── uploadRoutes.js    (CSV upload)                    │
├─────────────────────────────────────────────────────────┤
│  Middleware Layer                                        │
│  ├── CORS Middleware    (cross-origin requests)         │
│  ├── Body Parser        (JSON parsing)                  │
│  ├── Multer             (file upload handling)          │
│  └── Auth Middleware    (JWT verify, role checks)       │
├─────────────────────────────────────────────────────────┤
│  Controllers Layer                                       │
│  ├── authController.js  (business logic for auth)      │
│  └── uploadController.js (business logic for upload)   │
├─────────────────────────────────────────────────────────┤
│  Models Layer                                            │
│  └── User.js            (data schema & methods)          │
├─────────────────────────────────────────────────────────┤
│  Database Layer                                          │
│  └── MongoDB            (persistent storage)            │
└─────────────────────────────────────────────────────────┘
```

---

## 📊 Data Flow

### Login Flow

```
User                Frontend              Backend            Database
  │                    │                    │                   │
  ├─ Enter email ─────>│                    │                   │
  ├─ Enter password ───>│                    │                   │
  │                    │                    │                   │
  │                <── Show form ──         │                   │
  │                    │                    │                   │
  │                    ├─ Validate input   │                   │
  │                    │  (client-side)    │                   │
  │                    │                    │                   │
  │                    ├─ POST /auth/login ─────────────────>│
  │                    │                    │                   │
  │                    │          ┌─────────────────────────────┤
  │                    │          │ Find user by email          │
  │                    │          │ Compare password (bcrypt)   │
  │                    │          │ Check if active             │
  │                    │          │ Generate JWT token          │
  │                    │          └─────────────────────────────┤
  │                    │                    │                   │
  │                    │          <─ Return user + token ──────│
  │                    │                    │                   │
  │                    ├─ Store token in localStorage          │
  │                    │                    │                   │
  │    <── Show dashboard ──                │                   │
  │                    │                    │                   │
```

### CSV Upload Flow

```
Admin               Frontend              Backend            Database
  │                    │                    │                   │
  ├─ Select CSV ─────>│                    │                   │
  │                    │                    │                   │
  │                <── File selected ──     │                   │
  │                    │                    │                   │
  │                    ├─ POST /upload/students               │
  │                    │   + JWT token                         │
  │                    │   + file                              │
  │                    │                 (multer receives)      │
  │                    │                   │                   │
  │                    │     ┌────────────────────────────────┤
  │                    │     │ Verify token & admin role      │
  │                    │     │ Parse CSV file                 │
  │                    │     │ For each row:                  │
  │                    │     │  • Validate fields             │
  │                    │     │  • Check college email format  │
  │                    │     │  • Check for duplicates        │
  │                    │     │  • Hash password (bcrypt)      │
  │                    │     │  • Save to DB                  │
  │                    │     │ Delete CSV file                │
  │                    │     │ Generate report                │
  │                    │     └────────────────────────────────┤
  │                    │                    │                   │
  │                    │ <─ Return results ─────────────────*│
  │                    │                    │                   │
  │    <── Show results ──                  │                   │
  │                    │                    │                   │
```

---

## 🔄 API Endpoint Map

```
API Base: http://localhost:5000/api

Public Endpoints:
├── POST /auth/register
│   └── Create student account
├── POST /auth/login
│   └── Login any role
└── GET  /auth/verify
    └── Verify token status

Protected Endpoints:
├── GET  /auth/me
│   ├── Middleware: verifyToken
│   └── Get current user data
└── POST /upload/students
    ├── Middleware: verifyToken → isAdmin
    └── Bulk student upload

Utility Endpoints:
├── GET  /upload/status
│   └── Check upload capability
└── GET  /health
    └── Server health check
```

---

## 🔑 Key Files Explanation

### Core Files

#### `server.js` (Main Entry Point)
- Express app initialization
- CORS configuration
- Middleware setup
- Database connection
- Route mounting
- Error handling

#### `models/User.js`
- User schema definition
- Password hashing (bcrypt middleware)
- Password comparison method
- Email validation methods
- Timestamps

#### `middleware/authMiddleware.js`
- JWT verification
- Role-based access control
  - `isAdmin()`
  - `isProctor()`
  - `isStudent()`
  - `isAdminOrProctor()`

#### `controllers/authController.js`
- `register()` - Create student account
- `login()` - Authenticate user
- `getCurrentUser()` - Get current user data
- `verifyToken()` - Check token validity

#### `controllers/uploadController.js`
- `uploadStudents()` - Process CSV file
- `getUploadStatus()` - Return upload info

#### `routes/authRoutes.js`
- Public routes
- Protected routes
- Route middleware binding

#### `routes/uploadRoutes.js`
- Multer configuration
- File filter
- Upload routes
- Admin protection

### Frontend Files

#### `index.html`
- All UI pages
- Error/success message divs
- Form elements
- Modal dialogs

#### `auth-script.js` (NEW)
- API configuration
- Login handler
- Token management
- Auto-login
- Error display
- Role-based redirect

#### `style.css`
- All styling
- Responsive design
- Animations
- Dark/light themes

---

## 📦 Dependencies

### Backend Dependencies

```json
{
  "express": "^4.18.2",           // Web framework
  "mongoose": "^7.0.3",           // MongoDB ODM
  "bcryptjs": "^2.4.3",           // Password hashing
  "jsonwebtoken": "^9.0.0",       // JWT tokens
  "multer": "^1.4.5",             // File uploads
  "csv-parser": "^3.0.0",         // CSV parsing
  "dotenv": "^16.0.3",            // Environment variables
  "cors": "^2.8.5",               // CORS headers
  "express-validator": "^7.0.0"   // Input validation
}
```

### Development Dependencies

```json
{
  "nodemon": "^2.0.20"            // Auto-restart server
}
```

---

## 🗄️ Database Schema

### User Collection

```mongodb
{
  _id: ObjectId,
  name: String,                  // 2-50 characters
  email: String,                 // Unique, college format
  password: String,              // Hashed with bcryptjs
  role: Enum {
    student,                      // Default for registration
    proctor,                       // By admin only
    admin                          // By admin only
  },
  isActive: Boolean,             // Default: true
  createdAt: Date,               // Auto timestamp
  updatedAt: Date               // Auto timestamp
}
```

**Indexes:**
```
- email: 1 (unique)
- email + role: 1 (compound)
```

---

## 🔐 Security Layers

```
┌─────────────────────────────────────────┐
│  Input Validation (Client-Side)         │
│  ├─ Email format check                  │
│  └─ Password length check                │
└────────────────┬────────────────────────┘
                 ▼
┌─────────────────────────────────────────┐
│  CORS Middleware & Rate Limiting        │
│  ├─ Check origin                        │
│  └─ Limit requests                       │
└────────────────┬────────────────────────┘
                 ▼
┌─────────────────────────────────────────┐
│  Request Validation (Server-Side)       │
│  ├─ Email format                        │
│  ├─ College email domain               │
│  ├─ Password strength                   │
│  └─ Unique email check                  │
└────────────────┬────────────────────────┘
                 ▼
┌─────────────────────────────────────────┐
│  Authentication & Authorization         │
│  ├─ JWT verification                    │
│  ├─ Role-based access control          │
│  └─ Admin-only routes                   │
└────────────────┬────────────────────────┘
                 ▼
┌─────────────────────────────────────────┐
│  Data Protection                        │
│  ├─ Bcryptjs password hashing          │
│  ├─ JWT token signing                   │
│  ├─ HTTPS in production                 │
│  └─ Secure token storage               │
└────────────────┬────────────────────────┘
                 ▼
┌─────────────────────────────────────────┐
│  Error Handling                         │
│  ├─ Hide server details                 │
│  ├─ Log errors securely                 │
│  └─ Return generic messages             │
└─────────────────────────────────────────┘
```

---

## 🚀 Deployment Structure

### Development
```
localhost:3000   (Frontend - Live Server)
localhost:5000   (Backend - Node.js)
localhost:27017  (MongoDB)
```

### Production
```
api.yourdomain.com         (Backend)
app.yourdomain.com         (Frontend)
mongodb.yourdomain.com     (Database)
```

---

## 📋 Configuration Files

### `.env` Example
```env
MONGODB_URI=mongodb://localhost:27017/smart_proctoring
JWT_SECRET=very_secure_random_key_change_this
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
COLLEGE_EMAIL_DOMAIN=skit.org.in
```

### `.env.example` (Template)
```env
MONGODB_URI=
JWT_SECRET=
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
COLLEGE_EMAIL_DOMAIN=skit.org.in
```

### `.gitignore`
```
node_modules/
.env
.env.local
uploads/
.DS_Store
*.log
```

---

## 📈 Scalability

### For 1000+ Users
- Implement database indexing ✓
- Add caching (Redis)
- Implement pagination
- Add database replication
- Use CDN for static files
- Implement request queuing

### For Bulk Operations
- Batch processing for CSV
- Asynchronous job processing
- Progress tracking
- Email notifications
- Database transactions

---

## 🧪 Testing Structure

```
tests/
├── unit/
│   ├── auth.test.js
│   └── upload.test.js
├── integration/
│   ├── login.test.js
│   ├── upload.test.js
│   └── auth-flow.test.js
└── e2e/
    ├── student-flow.test.js
    ├── admin-flow.test.js
    └── proctor-flow.test.js
```

