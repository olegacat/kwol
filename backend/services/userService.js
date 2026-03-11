import bcrypt from 'bcryptjs';
import { prisma } from '../config/db.js';
import { validateRegister } from '../validators/registerSchema.js';

const userSelect = { id: true, email: true, name: true };

export async function createUser({ email, name, password }) {
  const parsed = validateRegister({ email, name, password });
  if (!parsed.success) {
    const err = new Error('Validation failed');
    err.statusCode = 400;
    err.errors = parsed.errors;
    throw err;
  }
  const { data } = parsed;
  const hashedPassword = await bcrypt.hash(data.password, 10);
  return prisma.user.create({
    data: {
      email: data.email,
      name: data.name,
      password: hashedPassword,
    },
    select: userSelect,
  });
}

export async function findByEmail(email) {
  return prisma.user.findUnique({
    where: { email: email.trim() },
  });
}

export async function findAll() {
  return prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
    select: userSelect,
  });
}

export async function deleteById(id) {
  return prisma.user.delete({
    where: { id },
  });
}
