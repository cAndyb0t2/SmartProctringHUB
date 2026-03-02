## 🎓 Smart Proctoring System - Complete Implementation

A production-ready Smart Proctoring System built with Node.js, Express, MongoDB, and vanilla JavaScript. Features role-based authentication, bulk CSV student uploads, and clean error handling without alerts.

---

## ✨ Key Features

### ✅ Authentication System
- **Role-Based Access Control**: Student, Proctor, Admin
- **JWT Token Authorization**: Secure token-based auth
- **College Email Validation**: Only `*.skit.org.in` emails
- **Password Security**: Bcryptjs hashing (10 rounds)
- **Auto-Login**: Persistent sessions via localStorage

### ✅ Bulk Student Management
- **CSV CSV Upload**: Admin-only bulk import
- **Validation**: Email format, password strength, duplicates
- **Error Reporting**: Detailed row-by-row error messages
- **File Cleanup**: Automatic deletion after processing
- **Progress Tracking**: Success/failure counts

### ✅ Clean Frontend (No Alerts)
- **Error Messages**: Displayed in styled HTML elements
- **Auto-Hide**: Messages disappear after 5 seconds
- **Role-Based Redirect**: Automatic dashboard navigation
- **Input Validation**: Client & server-side checks
- **Responsive Design**: Mobile-friendly UI

### ✅ Security Features
- **CORS**: Cross-origin request handling
- **JWT Verification**: Token validation on protected routes
- **Admin-Only Routes**: Upload restricted to admins
- **Error Hiding**: Generic messages in production
- **Email Uniqueness**: No duplicate registrations

---

## 📁 Project Structure

```
backend/
├── controllers/      # Business logic
├── middleware/       # Auth & custom middleware
├── models/          # Database schemas
├── routes/          # API endpoints
├── uploads/         # Temporary CSV storage
├── .env             # Environment config
├── server.js        # Main server
└── package.json

ppfull/
├── index.html       # Main UI (with error divs)
├── auth-script.js   # NEW auth without alerts
├── style.css        # Responsive styling
└── pics/            # Assets
```

---

## 🚀 Quick Start

### 1. Install & Setup Backend

```bash
cd backend
npm install

# Configure .env
echo "MONGODB_URI=mongodb://localhost:27017/smart_proctoring" > .env
echo "JWT_SECRET=your_secret_key" >> .env
echo "PORT=5000" >> .env

# Start server
npm run dev
```

Expected output:
```
✓ MongoDB Connected: localhost
✓ Server running on http://localhost:5000
```

### 2. Start Frontend

```bash
# Option A: Live Server (VS Code)
Right-click ppfull/index.html → Open with Live Server

# Option B: Python
python -m http.server 3000

# Option C: Node.js
npx serve -s ppfull -l 3000
```

### 3. Test APIs

```bash
# Health check
curl http://localhost:5000/api/health

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@skit.org.in",
    "password": "password123",
    "confirmPassword": "password123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@skit.org.in",
    "password": "password123"
  }'
```

---

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | ❌ | Create student account |
| POST | `/auth/login` | ❌ | Login any role |
| GET | `/auth/verify` | ❌ | Check token validity |
| GET | `/auth/me` | ✅ | Get current user |

### Upload
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/upload/students` | ✅ Admin | Bulk CSV upload |
| GET | `/upload/status` | ❌ | Upload capability info |

### Health
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/health` | ❌ | Server status |

---

## 🧪 Example Usage

### Register Student
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john.doe@skit.org.in",
    "password": "SecurePass123",
    "confirmPassword": "SecurePass123"
  }'
```

**Response:**
```json
{
  "status": "success",
  "message": "Registration successful",
  "data": {
    "user": {
      "_id": "...",
      "name": "John Doe",
      "email": "john.doe@skit.org.in",
      "role": "student"
    },
    "token": "eyJhbGciOi..."
  }
}
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@skit.org.in",
    "password": "SecurePass123"
  }'
```

### Upload CSV
```bash
curl -X POST http://localhost:5000/api/upload/students \
  -H "Authorization: Bearer <admin_token>" \
  -F "file=@students.csv"
```

**CSV Format:**
```csv
name,email,password
John Doe,john.doe@skit.org.in,Password123
Jane Smith,jane.smith@skit.org.in,Password456
```

---

## 📚 Documentation Files

| File | Purpose |
|------|---------|
| [SETUP_GUIDE.md](backend/SETUP_GUIDE.md) | Step-by-step installation |
| [API_TESTING_GUIDE.md](backend/API_TESTING_GUIDE.md) | Thunder Client/Postman examples |
| [CSV_UPLOAD_GUIDE.md](backend/CSV_UPLOAD_GUIDE.md) | Bulk import documentation |
| [FRONTEND_IMPLEMENTATION.md](ppfull/FRONTEND_IMPLEMENTATION.md) | Frontend auth system |
| [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) | Architecture & folder layout |

---

## 🔐 Security Best Practices

### Implemented ✅
- [x] JWT token authentication
- [x] Bcryptjs password hashing
- [x] CORS configuration
- [x] Role-based access control
- [x] College email validation
- [x] Input validation (client & server)
- [x] Error message hiding
- [x] File cleanup after upload

### Recommended for Production 🚀
- [ ] HTTPS/SSL encryption
- [ ] Rate limiting on login
- [ ] Account lockout mechanism
- [ ] Password reset email
- [ ] Two-factor authentication
- [ ] Database encryption
- [ ] Request logging
- [ ] Security headers (Helmet.js)

---

## 🧪 Testing

### Using Thunder Client

1. **Import Collection**
   - Create new collection
   - Add all endpoints
   - Use `{{token}}` for auth

2. **Test Sequence**
   ```
   1. Health Check → Verify server
   2. Register → Create student
   3. Login → Get token
   4. Get Me → Verify auth
   5. Upload CSV → Bulk import
   ```

3. **Check Responses**
   - Status codes (200, 201, 400, 401, 403)
   - Error messages
   - Token validity
   - Data integrity

See [API_TESTING_GUIDE.md](backend/API_TESTING_GUIDE.md) for complete examples.

---

## 💾 Database

### MongoDB Schema

**Users Collection:**
```javascript
{
  _id: ObjectId,
  name: String,              // 2-50 chars
  email: String,             // Unique, *.skit.org.in
  password: String,          // Hashed
  role: String,              // 'student'|'proctor'|'admin'
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
```javascript
db.users.createIndex({ email: 1 });
db.users.createIndex({ email: 1, role: 1 });
```

---

## 🔄 Frontend Authentication Flow

```
User Opens Site
       ↓
Check localStorage for token
       ↓
   ┌───┴────┐
   │        │
Token      No Token
Exists     Exists
   │        │
   ↓        ↓
Verify    Role Selection
with      Page
Backend
   │        │
   ├───┬────┘
   │   │
   │   ↓
   │  User Enters
   │  Credentials
   │   │
   ─┬──┴──→ Login API
    │        │
    │   ┌─────┴──────┐
    │   │            │
    │ Success      Error
    │   │            │
    │   ↓            ↓
    │  Store      Show Error
    │  Token      Message
    │   │
    └──→ Redirect to Dashboard
         Based on Role
```

---

## 📲 Error Messages (No Alerts!)

### Example: Invalid Email
```html
<!-- Before (Old) -->
alert('Invalid email format');

<!-- After (New) -->
<div id="studentErrorMessage" style="color: #d32f2f; ...">
  Invalid email format
</div>
```

Error messages are:
- ✅ Displayed in styled HTML elements
- ✅ Auto-hidden after 5 seconds
- ✅ Updated dynamically
- ✅ User-friendly text

---

## ⚙️ Configuration

### Backend `.env`
```env
# Database
MONGODB_URI=mongodb://localhost:27017/smart_proctoring

# JWT
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d

# Server
PORT=5000
NODE_ENV=development

# Email
COLLEGE_EMAIL_DOMAIN=skit.org.in
```

### Frontend `auth-script.js`
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
// Change port if backend runs elsewhere
```

---

## 📦 Dependencies

### Backend
```json
{
  "express": "4.18.2",
  "mongoose": "7.0.3",
  "bcryptjs": "2.4.3",
  "jsonwebtoken": "9.0.0",
  "multer": "1.4.5",
  "csv-parser": "3.0.0",
  "dotenv": "16.0.3",
  "cors": "2.8.5"
}
```

### Frontend
- Vanilla JavaScript (no frameworks)
- Fetch API for HTTP calls
- localStorage for token storage

---

## 🚀 Deployment

### Docker (Optional)

**Dockerfile:**
```dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

**Build & Run:**
```bash
docker build -t smart-proctoring .
docker run -p 5000:5000 smart-proctoring
```

### Environment Variables for Production
```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/smart_proctoring
JWT_SECRET=<generate_strong_secret>
NODE_ENV=production
PORT=5000
```

---

## 🐛 Troubleshooting

### MongoDB Connection Failed
```
Error: connect ECONNREFUSED
```
**Solution:**
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`
- Use MongoDB Atlas if local DB unavailable

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:**
- Update `origin` in `server.js`
- Ensure frontend and backend URLs match CORS config

### Token Expired
```
Token has expired. Please login again.
```
**Solution:**
- Login again to get new token
- Token expires after duration in `JWT_EXPIRE`

### CSV Upload Fails
```
Only CSV files are allowed
```
**Solution:**
- Ensure file is `.csv` format
- Check file size < 5MB
- Verify CSV headers: `name,email,password`

---

## 📞 Support & Resources

### Useful Links
- [Express.js Docs](https://expressjs.com/)
- [Mongoose Docs](https://mongoosejs.com/)
- [JWT Introduction](https://jwt.io/)
- [Bcryptjs Docs](https://github.com/dcodeIO/bcrypt.js)

### Debugging
1. **Check Browser Console** (F12 → Console)
2. **Check Server Terminal** (npm run dev output)
3. **Check MongoDB Data** (MongoDB Compass)
4. **Test API** (Thunder Client / Postman)

---

## 📝 Version History

### v1.0.0 (Current)
- ✅ User authentication (register/login)
- ✅ Role-based access control
- ✅ Bulk CSV student upload
- ✅ Clean error handling (no alerts)
- ✅ JWT token management
- ✅ Auto-login functionality

### Future Features 🚀
- [ ] Email verification
- [ ] Password reset
- [ ] Two-factor authentication
- [ ] Exam management
- [ ] Student monitoring
- [ ] Report generation
- [ ] Dashboard analytics

---

## 📄 License

This project is created for educational purposes at Sri Krishna Institute of Technology.

---

## 👥 Contributors

- Backend Development
- Frontend Design
- Database Architecture
- API Documentation

---

## ✅ Getting Started Checklist

- [ ] Clone/download repository
- [ ] Install Node.js 14+
- [ ] Install MongoDB
- [ ] Copy `.env` and configure
- [ ] Run `npm install` in backend
- [ ] Start backend: `npm run dev`
- [ ] Start frontend (Live Server)
- [ ] Test with Thunder Client
- [ ] Register first student
- [ ] Login and verify
- [ ] Create admin and test CSV upload
- [ ] Review documentation

---

## 🎯 Next Steps

1. **Review Documentation**
   - Read SETUP_GUIDE.md
   - Study PROJECT_STRUCTURE.md
   - Check API_TESTING_GUIDE.md

2. **Test The System**
   - Register students
   - Test login/logout
   - Upload CSV file
   - Verify database

3. **Customize**
   - Update college details
   - Change styling
   - Add more routes
   - Expand features

4. **Deploy**
   - Setup production `.env`
   - Configure HTTPS
   - Deploy to cloud
   - Monitor logs

---

**Happy Coding! 🚀**

For questions or issues, check the documentation files or examine the source code comments.

