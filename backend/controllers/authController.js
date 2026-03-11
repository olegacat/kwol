import bcrypt from 'bcryptjs';
import * as userService from '../services/userService.js';
import * as authService from '../services/authService.js';

async function sendTokens(res, user, statusCode = 200) {
  const accessToken = authService.signAccessToken({ userId: user.id, email: user.email });
  const { token: refreshToken, jti } = authService.signRefreshToken({ userId: user.id });
  await authService.saveRefreshToken(user.id, jti);

  return res.status(statusCode).json({
    ok: true,
    user: { id: user.id, email: user.email, name: user.name },
    accessToken,
    refreshToken,
    expiresIn: 900,
  });
}

export async function register(req, res) {
  const { email, name, password } = req.body;

  try {
    const existing = await userService.findByEmail(email);
    if (existing) {
      return res.status(400).json({
        ok: false,
        errors: ['Пользователь с таким e-mail уже зарегистрирован.'],
      });
    }

    const user = await userService.createUser({ email, name, password });
    return await sendTokens(res, user, 201);
  } catch (err) {
    if (err.statusCode === 400) {
      return res.status(400).json({ ok: false, errors: err.errors });
    }
    console.error(err);
    return res.status(500).json({
      ok: false,
      errors: ['Ошибка при сохранении пользователя.'],
    });
  }
}

export async function login(req, res) {
  const { email, password } = req.body;

  try {
    const user = await userService.findByEmail(email);
    if (!user) {
      return res.status(401).json({
        ok: false,
        errors: ['Неверный e-mail или пароль.'],
      });
    }
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({
        ok: false,
        errors: ['Неверный e-mail или пароль.'],
      });
    }
    return await sendTokens(res, { id: user.id, email: user.email, name: user.name });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      ok: false,
      errors: ['Ошибка входа.'],
    });
  }
}

export async function refresh(req, res) {
  const { refreshToken: token } = req.body;
  if (!token || typeof token !== 'string') {
    return res.status(400).json({ ok: false, errors: ['Refresh-токен обязателен.'] });
  }

  const payload = authService.verifyToken(token);
  if (!payload) {
    return res.status(401).json({ ok: false, errors: ['Недействительный или истёкший refresh-токен.'] });
  }

  const record = await authService.findRefreshToken(payload.jti);
  if (!record || record.expiresAt < new Date()) {
    return res.status(401).json({ ok: false, errors: ['Refresh-токен отозван или истёк.'] });
  }

  await authService.revokeRefreshToken(payload.jti);

  const user = record.user;
  const accessToken = authService.signAccessToken({ userId: user.id, email: user.email });
  const { token: newRefreshToken, jti } = authService.signRefreshToken({ userId: user.id });
  await authService.saveRefreshToken(user.id, jti);

  return res.json({
    ok: true,
    user: { id: user.id, email: user.email, name: user.name },
    accessToken,
    refreshToken: newRefreshToken,
    expiresIn: 900,
  });
}

export async function logout(req, res) {
  const { refreshToken: token } = req.body;
  if (token && typeof token === 'string') {
    const payload = authService.verifyToken(token);
    if (payload) await authService.revokeRefreshToken(payload.jti);
  } else if (req.user) {
    await authService.revokeAllUserTokens(req.user.userId);
  }
  return res.status(204).send();
}
