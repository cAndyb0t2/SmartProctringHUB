const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const USERS_FILE = path.join(__dirname, '..', 'data', 'users.json');

async function run() {
  if (!fs.existsSync(USERS_FILE)) {
    console.error('users.json not found');
    process.exit(1);
  }

  const raw = fs.readFileSync(USERS_FILE, 'utf8');
  let users = [];
  try { users = JSON.parse(raw || '[]'); } catch (e) { console.error('parse error', e); process.exit(1); }

  let changed = false;
  for (let u of users) {
    // if password doesn't look like bcrypt ($2a$...)
    if (typeof u.password === 'string' && !u.password.startsWith('$2a$') && !u.password.startsWith('$2b$') && !u.password.startsWith('$2y$')) {
      const hashed = await bcrypt.hash(u.password, 10);
      u.password = hashed;
      changed = true;
      console.log('Hashed password for', u.email);
    }
  }

  if (changed) {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
    console.log('users.json updated with hashed passwords');
  } else {
    console.log('No plaintext passwords detected');
  }
}

run().catch(err => { console.error(err); process.exit(1); });
