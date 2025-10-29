'use client';

import { ChangeEvent } from 'react';

interface TextInputProps {
  label: string;
  name: string;
  value: string | number;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  required?: boolean;
  type?: 'text' | 'number' | 'email' | 'password';
  placeholder?: string;
  textarea?: boolean;
  rows?: number;
  error?: string | null;
  step?: number;
  min?: number;
  max?: number;
}

export default function TextInput({
  label,
  name,
  value,
  onChange,
  required = false,
  type = 'text',
  placeholder = '',
  textarea = false,
  rows = 3,
  error = null,
  step,
  min,
  max,
}: TextInputProps) {
  // Prevent passing NaN to the input value attribute, which causes a React error.
  const processedValue = (type === 'number' && (value === null || Number.isNaN(value as number))) ? '' : value;

  const commonProps = {
    name,
    id: name,
    value: processedValue,
    onChange,
    required,
    placeholder,
    className: `mt-1 block w-full shadow-sm sm:text-sm focus:ring-green-500 focus:border-green-500 border-gray-300 rounded-md py-2 px-3 ${error ? 'border-red-500' : ''}`,
  };

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
      {textarea ? (
        <textarea {...commonProps} rows={rows} />
      ) : (
        <input {...commonProps} type={type} step={step} min={min} max={max} />
      )}
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
