import { prisma } from '../config/db.js';
import bcrypt from 'bcryptjs';

async function main() {
  const users = [
    { name: 'Alex', email: 'alex@example.com' },
    { name: 'Bella', email: 'bella@example.com' },
    { name: 'Chris', email: 'chris@example.com' },
    { name: 'Diana', email: 'diana@example.com' },
    { name: 'Ethan', email: 'ethan@example.com' },
    { name: 'Fiona', email: 'fiona@example.com' },
    { name: 'George', email: 'george@example.com' },
    { name: 'Hanna', email: 'hanna@example.com' },
    { name: 'Ivan', email: 'ivan@example.com' },
    { name: 'Julia', email: 'julia@example.com' },
  ];

  let created = 0;
  for (const u of users) {
    const exists = await prisma.user.findUnique({ where: { email: u.email } });
    if (exists) continue;
    const password = await bcrypt.hash(u.name, 10);
    await prisma.user.create({
      data: { email: u.email, name: u.name, password },
    });
    created += 1;
  }

  console.log(`Seed completed. Created ${created} user(s).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
