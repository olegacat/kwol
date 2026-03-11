import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { Button, LabeledInput } from '@/shared/ui';
import { registerApi } from '@/shared/api/kwolApi';
import { getAuth, setAuth } from '@/shared/lib/authStorage';
import { sanitizeEmail } from '@/shared/lib/sanitizeEmail';
import './RegisterDetailsPage.css';

const schema = z.object({
  name: z.string().min(1, 'Введите имя'),
  password: z
    .string()
    .min(1, 'Введите пароль')
    .min(6, 'Пароль должен быть не короче 6 символов')
    .refine((v) => /^[\x21-\x7E]+$/.test(v), 'Пароль должен быть на латинице'),
});

export function RegisterDetailsPage() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ name?: string; password?: string; form?: string }>({});
  const email = useMemo(() => {
    const raw = sessionStorage.getItem('kwol.pendingEmail') ?? '';
    return sanitizeEmail(raw);
  }, []);

  async function onSubmit() {
    if (!email) {
      setErrors({ form: 'Сначала введите e-mail' });
      navigate('/');
      return;
    }

    const parsed = schema.safeParse({ name, password });
    if (!parsed.success) {
      const next: { name?: string; password?: string; form?: string } = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === 'name' || key === 'password') next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    try {
      const res = await registerApi({ email, name: parsed.data.name, password: parsed.data.password });
      setAuth({ user: res.user, accessToken: res.accessToken, refreshToken: res.refreshToken });
      sessionStorage.removeItem('kwol.pendingEmail');
      navigate('/dashboard');
    } catch (e) {
      setErrors({ form: e instanceof Error ? e.message : 'Ошибка регистрации' });
    }
  }

  useEffect(() => {
    if (getAuth()) navigate('/dashboard');
  }, [navigate]);

  return (
    <div className="register-details-page">
      <div className="register-details-card">
        <h1 className="register-details-card__title">Регистрация</h1>
        <p className="register-details-card__subtitle">Введите имя и пароль.</p>

        <div className="register-details-card__fields">
          <LabeledInput
            id="name"
            type="text"
            label="Имя"
            placeholder="Введите имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
            error={errors.name}
          />
          <LabeledInput
            id="password"
            type="password"
            label="Пароль"
            placeholder="Введите пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />
        </div>

        <div className="register-details-card__actions">
          <Button variant="blue" className="register-details-card__btn" onClick={onSubmit}>
            ПРОДОЛЖИТЬ
          </Button>
        </div>

        {errors.form ? <div className="register-details-card__error">{errors.form}</div> : null}
      </div>
    </div>
  );
}

