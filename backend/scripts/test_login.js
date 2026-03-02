const userService = require('../services/userService');

async function test(){
  const email = 'test.user@skit.org.in';
  const pwd = 'password123';
  try{
    const user = await userService.findUserByEmail(email);
      console.log('user found:', !!user, user ? {email:user.email, role:user.role, storedPassword: user.password} : null);
    const ok = await userService.verifyPassword(user, pwd);
    console.log('password match:', ok);
  }catch(e){
    console.error('error', e.message || e);
  }
}

test();
