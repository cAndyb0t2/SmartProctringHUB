# Quick Start Guide - Smart Proctoring System

Get up and running in 5 minutes! ⚡

---

## ⚡ 5-Minute Setup

### Prerequisites (Install First)
- [ ] Node.js v14+ ([nodejs.org](https://nodejs.org))
- [ ] MongoDB ([mongodb.com](https://mongodb.com)) OR MongoDB Atlas account
- [ ] Thunder Client or Postman (for API testing)

---

## Step 1: Setup Backend (2 minutes)

```bash
# Navigate to backend
cd d:\VAC\backend

# Install dependencies
npm install
```

**Wait for installation to complete** ☕

---

## Step 2: Configure Database (1 minute)

### Option A: Local MongoDB

```bash
# Start MongoDB
mongod
```

Keep this terminal open.

### Option B: MongoDB Atlas (Cloud - Recommended)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create cluster
4. Get connection string (looks like: `mongodb+srv://...`)

---

## Step 3: Create `.env` File (1 minute)

```bash
# In backend folder, create .env file
```

**Copy this into `.env`:**

```env
MONGODB_URI=mongodb://localhost:27017/smart_proctoring
JWT_SECRET=super_secret_key_change_in_production
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
COLLEGE_EMAIL_DOMAIN=skit.org.in
```

**For MongoDB Atlas**, replace first line with your connection string.

---

## Step 4: Start Backend Server (< 1 minute)

```bash
# In backend folder
npm run dev
```

**Success looks like:**
```
✓ MongoDB Connected: localhost
✓ Server running on http://localhost:5000
✓ Environment: development
```

---

## Step 5: Start Frontend (< 1 minute)

### Option A: Live Server (VS Code)
1. Open `d:\VAC\ppfull\index.html`
2. Right-click → "Open with Live Server"
3. Browser opens automatically

### Option B: Python
```bash
cd d:\VAC\ppfull
python -m http.server 3000
```

### Option C: Node.js
```bash
npx serve -s d:\VAC\ppfull -l 3000
```

---

## Step 6: Test It Works ✅

**Open browser:**
```
http://localhost:3000
```

You should see:
- Smart Proctor Hub screen
- 3 role buttons (Student, Proctor, Admin)
- College logo and styling

---

## 🧪 Quick Test - Register & Login

### Test 1: Register Student

1. Click "Student" button
2. Fill form:
   - Name: `Test Student`
   - Email: `test.student@skit.org.in`
   - Password: `TestPass123`
3. Click LOGIN

**Success:** Should see student dashboard (NO alert!)

### Test 2: Logout & Login

1. Click LOGOUT button
2. Click "Student" again
3. Enter same credentials
4. Click LOGIN

**Success:** Should login again smoothly

---

## 🚀 Test CSV Upload (5 minutes)

### Create Admin Account

1. Open MongoDB Compass or MongoDB Atlas
2. Find `users` collection
3. Insert document:
```json
{
  "name": "Admin User",
  "email": "admin@skit.org.in",
  "password": "hashed_password",
  "role": "admin",
  "isActive": true,
  "createdAt": new Date(),
  "updatedAt": new Date()
}
```

OR register normally then update role to `admin` in database.

### Upload CSV

1. Login as admin
2. Go to Admin Dashboard
3. Find "Upload Students" section
4. Select this file:
```
backend/samples/students.csv
```
5. Click Upload

**Success:** Should show "50 students created!"

---

## ❌ Troubleshooting Quick Fixes

### "Cannot find module" error
```bash
npm install
```

### "MongoDB Connection Failed"
- Check MongoDB is running (`mongod` terminal window)
- OR verify MongoDB Atlas connection string

### "CORS Error"
- Ensure backend is running on port 5000
- Ensure frontend is running on port 3000

### "CSV file not accepted"
- Ensure file is `.csv` type
- Check file has headers: `name,email,password`

---

## 📚 Learn More

| Need to... | Read... |
|-----------|---------|
| Full setup details | `backend/SETUP_GUIDE.md` |
| Test all APIs | `backend/API_TESTING_GUIDE.md` |
| CSV upload details | `backend/CSV_UPLOAD_GUIDE.md` |
| Frontend auth system | `ppfull/FRONTEND_IMPLEMENTATION.md` |
| Project architecture | `PROJECT_STRUCTURE.md` |
| Overall overview | `README.md` |

---

## 🎯 What Works Now

✅ User registration
✅ User login
✅ Error messages (no alerts)
✅ Token storage in localStorage
✅ Auto-login on refresh
✅ Role-based dashboards
✅ CSV bulk upload
✅ Admin protection

---

## 💡 Pro Tips

1. **Use Thunder Client** for API testing
   - Import endpoints from documentation
   - Test before frontend integration

2. **Check Browser Console** (F12) for frontend errors

3. **Monitor Backend Terminal** for server logs

4. **Keep Documentation Nearby** for reference

5. **Use Sample CSV** at `backend/samples/students.csv` for testing

---

## 🔑 Default Test Credentials

After CSV upload, try:
```
Email: aarav.sharma@skit.org.in
Password: SecurePass123
```

(Or any from `backend/samples/students.csv`)

---

## 📋 Checklist - First Run

- [ ] Node.js installed
- [ ] MongoDB running
- [ ] `.env` file created
- [ ] `npm install` completed
- [ ] Backend server running (`npm run dev`)
- [ ] Frontend server running (Live Server/Python/Node)
- [ ] Can access `http://localhost:3000`
- [ ] Can register student account
- [ ] Can login successfully
- [ ] No `alert()` boxes - only styled error messages
- [ ] Can logout
- [ ] Admin account created
- [ ] CSV file uploaded successfully

---

## 🎓 Next Steps

1. **Review the documentation** to understand how it works
2. **Test all APIs** using Thunder Client
3. **Try different scenarios** (wrong password, invalid email, etc.)
4. **Upload sample CSV file**
5. **Login with uploaded student credentials**
6. **Read production guide** for deployment

---

## 💬 Questions?

### Check Documentation
- Installation → `SETUP_GUIDE.md`
- API Testing → `API_TESTING_GUIDE.md`
- Frontend → `FRONTEND_IMPLEMENTATION.md`
- Architecture → `PROJECT_STRUCTURE.md`

### Check Logs
- Browser console: F12 → Console tab
- Server terminal: See error messages
- MongoDB: Check collections directly

### Common Issues
See troubleshooting sections in:
- `SETUP_GUIDE.md`
- `README.md`
- API_TESTING_GUIDE.md`

---

## 🚀 You're Ready!

Everything is set up and ready to go.

**Start servers and test now!** ⚡

---

**Questions or issues?** → Check the detailed documentation files above.

Happy building! 🎓

