import { registerSchema, validateRegister as validateRegisterData } from '../validators/registerSchema.js';

export { registerSchema };

export function validateRegister(body) {
  return validateRegisterData(body);
}

export function registerValidation(req, res, next) {
  const parsed = validateRegister(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.errors });
  }
  req.body = parsed.data;
  next();
}
