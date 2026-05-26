import React, { useMemo } from 'react';

interface PasswordStrengthMeterProps {
  password: string;
}

type Strength = 'weak' | 'fair' | 'good' | 'strong';

function getStrength(password: string): { level: Strength; score: number; label: string } {
  let score = 0;
  if (password.length >= 8) score++;
  if (password.length >= 12) score++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;
  if (/[^a-zA-Z0-9]/.test(password)) score++;

  if (score <= 1) return { level: 'weak', score: 25, label: 'Weak' };
  if (score === 2) return { level: 'fair', score: 50, label: 'Fair' };
  if (score === 3) return { level: 'good', score: 75, label: 'Good' };
  return { level: 'strong', score: 100, label: 'Strong' };
}

const barColors: Record<Strength, string> = {
  weak: 'bg-error-500',
  fair: 'bg-warning-500',
  good: 'bg-primary-500',
  strong: 'bg-success-500',
};

export const PasswordStrengthMeter: React.FC<PasswordStrengthMeterProps> = ({ password }) => {
  const { score, label, level } = useMemo(() => getStrength(password), [password]);

  if (!password) return null;

  return (
    <div className="mt-2" aria-live="polite">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-gray-600">Password strength</span>
        <span
          className={`font-medium ${
            level === 'weak'
              ? 'text-error-700'
              : level === 'fair'
                ? 'text-warning-700'
                : level === 'good'
                  ? 'text-primary-700'
                  : 'text-success-700'
          }`}
        >
          {label}
        </span>
      </div>
      <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${barColors[level]}`}
          style={{ width: `${score}%` }}
        />
      </div>
      <ul className="mt-2 text-xs text-gray-500 space-y-0.5">
        <li className={password.length >= 8 ? 'text-success-700' : ''}>At least 8 characters</li>
        <li className={/[A-Z]/.test(password) && /[a-z]/.test(password) ? 'text-success-700' : ''}>
          Upper &amp; lowercase letters
        </li>
        <li className={/\d/.test(password) ? 'text-success-700' : ''}>At least one number</li>
      </ul>
    </div>
  );
};
