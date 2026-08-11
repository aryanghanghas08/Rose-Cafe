/**
 * Run with: node prisma/seed.js
 * Make sure DATABASE_URL is set and prisma generate/migrate has been run.
 */
const bcrypt = require('bcryptjs');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('adminpassword', 10);
  const existing = await prisma.user.findUnique({ where: { email: 'admin@rose.cafe' } });
  if (!existing) {
    await prisma.user.create({
      data: {
        email: 'admin@rose.cafe',
        name: 'Admin',
        password,
        role: 'ADMIN'
      }
    });
    console.log('Created admin@rose.cafe with password adminpassword (change this)');
  } else {
    console.log('Admin already exists');
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
