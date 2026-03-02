const sheetsService = require('./sheetsService');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');

// Local file fallback when Google Sheets not configured
const DATA_DIR = path.join(__dirname, '..', 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
let useFileStorage = false;

function _ensureDataDir() {
    if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(USERS_FILE)) {
        fs.writeFileSync(USERS_FILE, JSON.stringify([]), 'utf8');
    }
}

function _readUsersFile() {
    _ensureDataDir();
    const raw = fs.readFileSync(USERS_FILE, 'utf8');
    try {
        return JSON.parse(raw || '[]');
    } catch (err) {
        return [];
    }
}

function _writeUsersFile(arr) {
    _ensureDataDir();
    fs.writeFileSync(USERS_FILE, JSON.stringify(arr, null, 2), 'utf8');
}

const ROLES = ['student','proctor','admin'];
const SHEET_NAMES = {
    student: 'Students',
    proctor: 'Proctors',
    admin: 'Admins'
};

// ensure a sheet exists for a given role; returns the sheet or null if fallback
async function _ensureSheetForRole(role) {
    if (!ROLES.includes(role)) {
        throw new Error(`Invalid role: ${role}`);
    }

    let doc;
    try {
        doc = sheetsService.getDoc();
    } catch (err) {
        // attempt to initialize if not yet initialized
        try {
            await sheetsService.init();
            doc = sheetsService.getDoc();
        } catch (err2) {
            // fallback to file storage
            useFileStorage = true;
            _ensureDataDir();
            return null;
        }
    }

    const title = SHEET_NAMES[role];
    let sheet = doc.sheetsByTitle[title];
    if (!sheet) {
        sheet = await doc.addSheet({
            title,
            headerValues: ['name', 'email', 'password', 'role', 'isActive', 'createdAt']
        });
    }
    return sheet;
}

async function findUserByEmail(email) {
    if (!email) return null;
    // initialize sheets or fallback
    // if using sheets, search each role-specific sheet in order
    if (useFileStorage) {
        const users = _readUsersFile();
        const u = users.find(u => u.email && u.email.toLowerCase() === email.toLowerCase());
        if (!u) return null;
        return { ...u };
    }

    // try each role sheet until found
    for (const role of ROLES) {
        const sheet = await _ensureSheetForRole(role);
        if (!sheet) continue;
        const rows = await sheet.getRows();
        const row = rows.find(r => r.email && r.email.toLowerCase() === email.toLowerCase());
        if (row) {
            return {
                name: row.name,
                email: row.email,
                password: row.password,
                role: row.role || role,
                isActive: (row.isActive === 'true' || row.isActive === true || row.isActive === 'TRUE'),
                _row: row
            };
        }
    }

    return null;
}

async function createUser({ name, email, password, role = 'student' }) {
    const hashed = await bcrypt.hash(password, 10);

    // duplicate check across all roles
    const existing = await findUserByEmail(email);
    if (existing) {
        throw new Error('Email already registered');
    }

    if (useFileStorage) {
        const users = _readUsersFile();
        const newUser = {
            name: name.trim(),
            email: email.toLowerCase(),
            password: hashed,
            role,
            isActive: true,
            createdAt: new Date().toISOString()
        };
        users.push(newUser);
        _writeUsersFile(users);
        return { ...newUser };
    }

    // use role-specific sheet
    const sheet = await _ensureSheetForRole(role);
    const newRow = await sheet.addRow({
        name: name.trim(),
        email: email.toLowerCase(),
        password: hashed,
        role,
        isActive: true,
        createdAt: new Date().toISOString()
    });
    return {
        name: newRow.name,
        email: newRow.email,
        role: newRow.role,
        isActive: true,
        _row: newRow
    };
}

async function verifyPassword(user, enteredPassword) {
    if (!user || !user.password) return false;
    return await bcrypt.compare(enteredPassword, user.password);
}

module.exports = {
    findUserByEmail,
    createUser,
    verifyPassword
};
