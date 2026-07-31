require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

console.log('DATABASE_URL:', process.env.DATABASE_URL);

const p = new PrismaClient({
  datasourceUrl: process.env.DATABASE_URL,
  log: ['error', 'warn', 'info'],
});

async function main() {
  try {
    const count = await p.user.count();
    console.log('DB OK. User count:', count);
  } catch(e) {
    console.error('PRISMA ERROR:', e.message);
    console.error('Error code:', e.errorCode);
  }

  try {
    const bcrypt = require('bcryptjs');
    console.log('bcryptjs type:', typeof bcrypt);
    console.log('bcryptjs.hash type:', typeof bcrypt.hash);
    console.log('bcryptjs.default?.hash type:', typeof bcrypt.default?.hash);

    // Test which API shape works
    const hashFn = bcrypt.hash || bcrypt.default?.hash;
    if (hashFn) {
      const result = await hashFn('test123', 10);
      console.log('Hash result:', result.substring(0, 20) + '...');
    } else {
      console.error('NO hash function found');
    }
  } catch(e) {
    console.error('BCRYPT ERROR:', e.message);
  }

  await p['$disconnect']();
}

main();
