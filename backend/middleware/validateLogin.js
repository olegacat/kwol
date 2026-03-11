import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().trim().min(1, 'E-mail обязателен.').email('Некорректный формат e-mail.'),
  password: z.string().min(1, 'Пароль обязателен.'),
});

export function loginValidation(req, res, next) {
  const result = loginSchema.safeParse(req.body);
  if (!result.success) {
    const errors = result.error.errors.map((e) => e.message);
    return res.status(400).json({ ok: false, errors });
  }
  req.body = result.data;
  next();
}
