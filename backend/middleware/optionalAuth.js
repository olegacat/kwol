import * as authService from '../services/authService.js';

export function optionalAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return next();
  }
  const token = header.slice(7);
  const payload = authService.verifyToken(token);
  if (payload) req.user = { userId: payload.sub, email: payload.email };
  next();
}
