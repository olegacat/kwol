import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { z } from 'zod';
import { Button, LabeledInput } from '@/shared/ui';
import { loginApi } from '@/shared/api/kwolApi';
import { getAuth, setAuth } from '@/shared/lib/authStorage';
import { sanitizeEmail } from '@/shared/lib/sanitizeEmail';
import './LoginPage.css';

const schema = z.object({
  email: z.string().min(1, 'Введите корпоративный e-mail').email('Введите корректный e-mail'),
  password: z.string().min(1, 'Введите пароль'),
});

export function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});

  async function onSubmit() {
    const prepared = sanitizeEmail(email);
    setEmail(prepared);
    const parsed = schema.safeParse({ email: prepared, password });
    if (!parsed.success) {
      const next: { email?: string; password?: string; form?: string } = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === 'email' || key === 'password') next[key] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    try {
      const res = await loginApi({ email: parsed.data.email, password: parsed.data.password });
      setAuth({ user: res.user, accessToken: res.accessToken, refreshToken: res.refreshToken });
      navigate('/dashboard');
    } catch (e) {
      setErrors({ form: e instanceof Error ? e.message : 'Ошибка входа' });
    }
  }

  if (getAuth()) {
    navigate('/dashboard');
    return null;
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h1 className="login-card__title">Войти</h1>

        <div className="login-card__fields">
          <LabeledInput
            id="loginEmail"
            type="email"
            label="Корпоративный e-mail"
            placeholder="Введи почту"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={errors.email}
          />
          <LabeledInput
            id="loginPassword"
            type="password"
            label="Пароль"
            placeholder="Введите пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
          />
        </div>

        <div className="login-card__actions">
          <Button variant="blue" className="login-card__btn" onClick={onSubmit}>
            ВОЙТИ
          </Button>
          <Button variant="gray" className="login-card__btn" onClick={() => navigate('/')}>
            регистрация
          </Button>
        </div>

        {errors.form ? <div className="login-card__error">{errors.form}</div> : null}
      </div>
    </div>
  );
}

