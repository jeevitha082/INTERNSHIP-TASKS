const bcrypt = require('bcrypt');

const password = process.env.DEMO_PASSWORD || 'student-demo-password';

async function passwordDemo() {
  const hashPassword = await bcrypt.hash(password, 10);
  console.log('ORIGINAL PASSWORD:', password);
  console.log('HASHED PASSWORD:', hashPassword);

  const isMatch = await bcrypt.compare(password, hashPassword);
  console.log('MATCHED PASSWORD:', isMatch);

  const isWrongMatch = await bcrypt.compare('incorrect-password', hashPassword);
  console.log('WRONG PASSWORD MATCH:', isWrongMatch);
}

passwordDemo().catch((error) => {
  console.error('Password hashing demo failed:', error);
  process.exitCode = 1;
});
