import * as authService from '../services/authService.js';

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ ok: false, errors: ['Требуется авторизация.'] });
  }
  const token = header.slice(7);
  const payload = authService.verifyToken(token);
  if (!payload) {
    return res.status(401).json({ ok: false, errors: ['Недействительный или истёкший токен.'] });
  }
  req.user = { userId: payload.sub, email: payload.email };
  next();
}
