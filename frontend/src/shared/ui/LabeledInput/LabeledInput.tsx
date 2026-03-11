import type { InputHTMLAttributes, ReactNode } from 'react';
import './LabeledInput.css';

export interface LabeledInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode;
  error?: ReactNode;
}

export function LabeledInput({ id, label, error, className = '', ...props }: LabeledInputProps) {
  if (!id) {
    throw new Error('LabeledInput: "id" is required');
  }

  return (
    <div className={`ui-labeled-input ${className}`.trim()}>
      <label className="ui-labeled-input__label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className={`ui-labeled-input__input ${error ? 'ui-labeled-input__input--error' : ''}`.trim()}
        aria-invalid={error ? 'true' : props['aria-invalid']}
        {...props}
      />
      {error ? <div className="ui-labeled-input__error">{error}</div> : null}
    </div>
  );
}
