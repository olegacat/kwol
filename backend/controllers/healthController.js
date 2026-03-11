import { prisma } from '../config/db.js';

export async function health(_req, res) {
  try {
    await prisma.$connect();
    res.json({ ok: true, db: 'connected' });
  } catch (err) {
    res.status(500).json({ ok: false, db: err.message });
  }
}
