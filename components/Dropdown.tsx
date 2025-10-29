'use client';

import { useState, useRef, useEffect } from 'react';

interface DropdownProps {
  label: string;
  name: string;
  options: readonly { value: string; label: string }[] | readonly string[];
  value: string;
  onChange: (name: string, value: string) => void;
  placeholder?: string;
  error?: string;
}

export default function Dropdown({
  label,
  name,
  options,
  value,
  onChange,
  placeholder = 'Select...',
  error,
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  const isStringArray = (opts: readonly any[]): opts is readonly string[] => {
    return typeof opts[0] === 'string';
  };

  const getLabel = (val: string) => {
    if (isStringArray(options)) {
      return val || placeholder;
    }
    const selectedOption = options.find((option) => option.value === val);
    return selectedOption ? selectedOption.label : placeholder;
  };

  const handleSelect = (selectedValue: string) => {
    onChange(name, selectedValue);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const buttonClassName = `relative w-full cursor-default rounded-md border bg-white py-2 pl-3 pr-10 text-left shadow-sm focus:outline-none focus:ring-1 sm:text-sm ${
    error
      ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
      : 'border-gray-300 focus:border-green-500 focus:ring-green-500'
  }`;

  return (
    <div ref={selectRef}>
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="relative mt-1">
        <button
          type="button"
          id={name}
          className={buttonClassName}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="block truncate">{getLabel(value)}</span>
          <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
            <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M10 13.293l-4.146-4.147a.75.75 0 011.06-1.06L10 11.172l3.086-3.086a.75.75 0 111.06 1.06L10 13.293z" clipRule="evenodd" />
            </svg>
          </span>
        </button>
        {isOpen && (
          <ul className="absolute z-10 mt-1 max-h-60 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none sm:text-sm">
            {isStringArray(options)
              ? options.map((option) => (
                  <li
                    key={option}
                    onClick={() => handleSelect(option)}
                    className="relative cursor-default select-none py-2 pl-3 pr-9 text-gray-900 hover:bg-green-600 hover:text-white"
                  >
                    <span className="block truncate">{option}</span>
                  </li>
                ))
              : options.map((option) => (
                  <li
                    key={option.value}
                    onClick={() => handleSelect(option.value)}
                    className="relative cursor-default select-none py-2 pl-3 pr-9 text-gray-900 hover:bg-green-600 hover:text-white"
                  >
                    <span className="block truncate">{option.label}</span>
                  </li>
                ))}
          </ul>
        )}
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
