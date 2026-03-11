import type { CSSProperties, ReactNode } from 'react';
import './CheckboxConsent.css';

export interface CheckboxConsentProps {
  defaultChecked?: boolean;
  iconUrl: string;
  textBeforeLink: ReactNode;
  linkText: ReactNode;
  linkHref?: string;
  className?: string;
}

export function CheckboxConsent({
  defaultChecked = false,
  iconUrl,
  textBeforeLink,
  linkText,
  linkHref = '#',
  className = '',
}: CheckboxConsentProps) {
  return (
    <label
      className={`ui-checkbox-consent ${className}`.trim()}
      style={{ ['--checkbox-svg' as string]: `url("${iconUrl}")` } as CSSProperties}
    >
      <input type="checkbox" defaultChecked={defaultChecked} className="ui-checkbox-consent__input" />
      <span className="ui-checkbox-consent__box" aria-hidden />
      <span className="ui-checkbox-consent__text">
        {textBeforeLink}{' '}
        <a href={linkHref} className="ui-checkbox-consent__link">
          {linkText}
        </a>
        <br />
      </span>
    </label>
  );
}
