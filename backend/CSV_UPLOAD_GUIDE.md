# CSV Bulk Student Upload Guide

## 📋 Overview

This guide explains how to upload multiple students at once using CSV files. Only administrators can perform this action.

---

## ✅ CSV File Requirements

### Format
```
name,email,password
```

### Column Specifications

| Field | Type | Rules | Example |
|-------|------|-------|---------|
| **name** | String | 2-50 chars, required | John Doe |
| **email** | String | `*.skit.org.in` format, unique | john.doe@skit.org.in |
| **password** | String | Min 6 chars, required | SecurePass123 |

### Sample CSV File: `students.csv`

```csv
name,email,password
John Doe,john.doe@skit.org.in,SecurePass123
Jane Smith,jane.smith@skit.org.in,JaneSecure456
Raj Kumar,raj.kumar@skit.org.in,RajPass789
Priya Sharma,priya.sharma@skit.org.in,PriyaSecure101
Arjun Singh,arjun.singh@skit.org.in,ArjunPass202
Neha Patel,neha.patel@skit.org.in,NehaSecure303
Vikram Reddy,vikram.reddy@skit.org.in,VikramPass404
Anjali Verma,anjali.verma@skit.org.in,AnjaliSecure505
Rohan Gupta,rohan.gupta@skit.org.in,RohanPass606
Sneha Menon,sneha.menon@skit.org.in,SnehaSecure707
```

---

## 🚀 Upload Methods

### Method 1: Using Postman / Thunder Client

#### Step 1: Create a Request
- **Method:** POST
- **URL:** `http://localhost:5000/api/upload/students`
- **Headers:**
  ```
  Authorization: Bearer <admin_jwt_token>
  ```

#### Step 2: Add Body
- **Type:** form-data
- **Key:** `file`
- **Value:** Select your CSV file

#### Step 3: Send
```
POST /api/upload/students HTTP/1.1
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: multipart/form-data

--boundary123
Content-Disposition: form-data; name="file"; filename="students.csv"
Content-Type: text/csv

name,email,password
John Doe,john.doe@skit.org.in,SecurePass123
...
```

---

### Method 2: Using curl Command

```bash
curl -X POST http://localhost:5000/api/upload/students \
  -H "Authorization: Bearer <admin_token>" \
  -F "file=@students.csv"
```

---

### Method 3: Using JavaScript Fetch

```javascript
async function uploadStudents(file, adminToken) {
    const formData = new FormData();
    formData.append('file', file);
    
    try {
        const response = await fetch('http://localhost:5000/api/upload/students', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${adminToken}`
            },
            body: formData
        });
        
        const data = await response.json();
        console.log(data);
        
        if (data.status === 'success') {
            alert(`✅ ${data.data.summary.successCount} students uploaded!`);
        } else if (data.status === 'partial') {
            alert(`⚠️ Partial upload: ${data.data.summary.successCount} success, ${data.data.summary.failureCount} failed`);
        }
        
    } catch (error) {
        console.error('Upload failed:', error);
    }
}

// Usage
const fileInput = document.querySelector('input[type="file"]');
const adminToken = localStorage.getItem('userToken');
fileInput.addEventListener('change', (e) => {
    uploadStudents(e.target.files[0], adminToken);
});
```

---

## ✨ Response Handling

### Success Response (All students created)
```json
{
    "status": "success",
    "message": "Upload completed. 10 students created.",
    "data": {
        "summary": {
            "totalRows": 10,
            "successCount": 10,
            "failureCount": 0,
            "duplicateCount": 0,
            "errorCount": 0
        }
    }
}
```

### Partial Success (Some failed)
```json
{
    "status": "partial",
    "message": "Upload completed. 8 students created.",
    "data": {
        "summary": {
            "totalRows": 10,
            "successCount": 8,
            "failureCount": 2,
            "duplicateCount": 0,
            "errorCount": 2
        },
        "errors": [
            {
                "row": 5,
                "message": "Invalid email format: invalid@email.com",
                "data": {
                    "name": "Test User",
                    "email": "invalid@email.com",
                    "password": "pass123"
                }
            },
            {
                "row": 8,
                "message": "Password too short (min 6 characters): student.name@skit.org.in",
                "data": { ... }
            }
        ]
    }
}
```

### Duplicate Emails
```json
{
    "status": "partial",
    "message": "Upload completed. 9 students created.",
    "data": {
        "summary": {
            "totalRows": 10,
            "successCount": 9,
            "failureCount": 1,
            "duplicateCount": 1,
            "errorCount": 0
        },
        "duplicates": [
            {
                "email": "john.doe@skit.org.in",
                "message": "Email already registered"
            }
        ]
    }
}
```

---

## 🔍 Validation Details

### Email Format Validation
```
✅ Valid:    john.doe@skit.org.in
✅ Valid:    j.doe@skit.org.in
✅ Valid:    john_doe@skit.org.in
✅ Valid:    john-doe@skit.org.in

❌ Invalid:  john@gmail.com                 (not skit.org.in)
❌ Invalid:  john.doe@skit.edu.in          (wrong domain)
❌ Invalid:  john doe@skit.org.in          (spaces)
❌ Invalid:  john.doe@                      (incomplete)
```

### Password Requirements
```
✅ Valid:    "SecurePass123"               (6+ characters)
✅ Valid:    "password"                    (6+ characters)
✅ Valid:    "123456"                      (6+ characters)

❌ Invalid:  "pass"                        (less than 6)
❌ Invalid:  "123"                         (less than 6)
```

### Name Requirements
```
✅ Valid:    "John Doe"                    (2-50 chars)
✅ Valid:    "J"                           (Invalid: only 1 char)
✅ Valid:    "A Very Long Name With Many Characters That Is Still Valid"

❌ Invalid:  "A"                           (less than 2)
❌ Invalid:  ""                            (empty)
```

---

## 📊 Bulk Upload Examples

### Example 1: Department-wide Upload (100 Students)

Create `cse_students.csv`:
```csv
name,email,password
Aarav Sharma,aarav.sharma@skit.org.in,Pass@123
Bhavna Singh,bhavna.singh@skit.org.in,Pass@456
Chetan Kumar,chetan.kumar@skit.org.in,Pass@789
...
```

Upload via Postman:
```
POST http://localhost:5000/api/upload/students
Authorization: Bearer <token>
Body: form-data → file: cse_students.csv
```

Expected Response:
```
✅ 100 students created
```

---

### Example 2: Mixed Success/Failure Upload

Create `students_mixed.csv`:
```csv
name,email,password
Valid Student,valid.student@skit.org.in,ValidPass123
Invalid Email,invalid-email.com,ValidPass123
Short Pass,short@skit.org.in,123
Good Student,good.student@skit.org.in,GoodPass456
Duplicate,john.doe@skit.org.in,DupPass789
```

Upload Response:
```json
{
    "status": "partial",
    "message": "Upload completed. 2 students created.",
    "data": {
        "summary": {
            "totalRows": 5,
            "successCount": 2,
            "failureCount": 3,
            "duplicateCount": 1
        },
        "errors": [
            {
                "row": 2,
                "message": "Invalid email format: invalid-email.com"
            },
            {
                "row": 3,
                "message": "Password too short (min 6 characters): short@skit.org.in"
            }
        ],
        "duplicates": [
            {
                "email": "john.doe@skit.org.in",
                "message": "Email already registered"
            }
        ]
    }
}
```

---

## 🛠️ Troubleshooting

### Issue: "Only CSV files are allowed"
**Cause:** File is not in CSV format
**Solution:** 
- Save as `.csv` file
- Check file type in Postman form-data
- Ensure MIME type is `text/csv`

### Issue: "Please upload a CSV file"
**Cause:** No file selected in form-data
**Solution:**
- Make sure `file` field has a value
- Verify file path is correct
- Check file size is under 5MB

### Issue: "Invalid email format"
**Cause:** Email doesn't match `*.skit.org.in`
**Solution:**
- Check spelling of domain
- Use full format: `name.branch@skit.org.in`
- Remove spaces from emails

### Issue: "Email already registered"
**Cause:** Email already exists in database
**Solution:**
- Remove duplicate from CSV
- Use unique email addresses
- Contact admin to delete old account

### Issue: "Password too short"
**Cause:** Password less than 6 characters
**Solution:**
- Ensure all passwords have minimum 6 characters
- Check for typos in CSV

### Issue: 401 Unauthorized
**Cause:** Invalid or missing JWT token
**Solution:**
- Login as admin first
- Copy token from localStorage
- Include in Authorization header
- Check token hasn't expired

### Issue: 403 Forbidden
**Cause:** User is not admin
**Solution:**
- Only admins can upload
- Login with admin account
- Check user role in database

---

## 📝 Best Practices

1. **Validate CSV Before Upload**
   - Use Excel/Google Sheets to create
   - Check for typos
   - Ensure no duplicate emails

2. **Use Unique Passwords**
   - Generate unique passwords for security
   - Consider random password generator
   - Notify students of their credentials

3. **Batch Size**
   - Upload 50-100 students at a time
   - Wait for response before next upload
   - Monitor for errors

4. **Email Format**
   - Use `firstname.lastname@skit.org.in`
   - Avoid special characters except `.`, `-`, `_`
   - Keep consistent casing

5. **Backup & Logs**
   - Keep original CSV files
   - Note upload timestamps
   - Monitor error reports

---

## 🔒 Security Notes

- Passwords are auto-hashed using bcryptjs
- CSV files are deleted after processing
- Uploaded files are not stored permanently
- Only HTTPS in production
- JWT token required for authentication
- Only admin role can upload
- All uploads are logged

---

## 📄 Generated Student Account

After successful upload, each student gets:

```json
{
    "_id": "unique_mongodb_id",
    "name": "John Doe",
    "email": "john.doe@skit.org.in",
    "password": "hashed_password",
    "role": "student",
    "isActive": true,
    "createdAt": "2026-02-06T10:30:00.000Z"
}
```

Students can then:
- Login with email and password
- Access student dashboard
- Take exams
- View grades and announcements

