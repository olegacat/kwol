import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, CheckboxConsent, LabeledInput } from '@/shared/ui';
import checkboxSvg from '@/assets/сheckbox.svg?url';
import { sanitizeEmail } from '@/shared/lib/sanitizeEmail';
import { z } from 'zod';
import './RegistrationPage.css';

const emailSchema = z
  .string()
  .min(1, 'Введите корпоративный e-mail')
  .email('Введите корректный e-mail');

function sendEmailVerification(email: string): Promise<void> {
  console.log('идет отправка проверки почты...', email);
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('успех');
      resolve();
    }, 600);
  });
}

export function RegistrationPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);

  async function onContinue() {
    const prepared = sanitizeEmail(email);
    setEmail(prepared);

    const result = emailSchema.safeParse(prepared);
    if (!result.success) {
      setEmailError(result.error.issues[0]?.message ?? 'Проверьте e-mail');
      return;
    }

    setEmailError(null);
    await sendEmailVerification(result.data);
    sessionStorage.setItem('kwol.pendingEmail', result.data);
    navigate('/register/details');
  }

  return (
    <div className="registration-page">
      <div className="registration-card">
        <h1 className="registration-card__title">Регистрация</h1>

        <LabeledInput
          id="email"
          type="email"
          placeholder="Введи почту"
          label="Корпоративный e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={emailError ?? undefined}
        />

        <CheckboxConsent
          defaultChecked
          iconUrl={checkboxSvg}
          textBeforeLink="Я подтверждаю согласие с"
          linkText="политикой конфиденциальности"
        />

        <div className="registration-card__actions">
          <Button variant="blue" className="registration-card__btn" onClick={onContinue}>
            ПРОДОЛЖИТЬ
          </Button>
          <Button variant="gray" className="registration-card__btn" onClick={() => navigate('/login')}>
            войти
          </Button>
        </div>

        <div className="registration-card__footer">
          <p className="registration-card__footer-line1">
            Возник вопрос или что-то сломалось?
          </p>
          <p className="registration-card__footer-line2">
            <a href="#" className="registration-card__footer-link">
              Вступай в чат и задавай вопрос
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
