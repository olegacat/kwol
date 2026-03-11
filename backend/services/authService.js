import jwt from 'jsonwebtoken';
import crypto from 'node:crypto';
import { prisma } from '../config/db.js';
import authConfig from '../config/auth.js';

const { jwtSecret, accessTokenExpiry, refreshTokenExpiry } = authConfig;

export function signAccessToken(payload) {
  return jwt.sign(
    { sub: payload.userId, email: payload.email },
    jwtSecret,
    { expiresIn: accessTokenExpiry }
  );
}

export function signRefreshToken(payload) {
  const jti = crypto.randomUUID();
  const token = jwt.sign(
    { sub: payload.userId, jti },
    jwtSecret,
    { expiresIn: refreshTokenExpiry }
  );
  return { token, jti };
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, jwtSecret);
  } catch {
    return null;
  }
}

export async function saveRefreshToken(userId, jti) {
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);
  return prisma.refreshToken.create({
    data: { jti, userId, expiresAt },
  });
}

export async function findRefreshToken(jti) {
  return prisma.refreshToken.findUnique({
    where: { jti },
    include: { user: { select: { id: true, email: true, name: true } } },
  });
}
 