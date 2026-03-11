import { z } from 'zod';

const latinOnlyRegex = /^[a-zA-Z0-9!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]+$/;

export const registerSchema = z.object({
  email: z
    .string({ required_error: 'E-mail обязателен.' })
    .trim()
    .min(1, 'E-mail обязателен.')
    .email('Некорректный формат e-mail.'),
  name: z
    .string({ required_error: 'Имя обязательно.' })
    .trim()
    .min(1, 'Имя не может быть пустым.'),
  password: z
    .string({ required_error: 'Пароль обязателен.' })
    .min(6, 'Пароль должен быть не короче 6 символов.')
    .regex(latinOnlyRegex, 'Пароль должен содержать только латиницу и допустимые символы.'),
});

export function validateRegister(body) {
  const result = registerSchema.safeParse(body);
  if (result.success) {
    return { success: true, data: result.data };
  }
  const errors = result.error.errors.map((e) => e.message);
  return { success: false, errors };
}
