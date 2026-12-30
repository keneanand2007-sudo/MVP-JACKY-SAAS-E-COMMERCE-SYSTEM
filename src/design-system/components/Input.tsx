import React from 'react';
import { Search, X } from 'lucide-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
}

export const Input: React.FC<InputProps> = ({
  label,
  hint,
  error,
  leftIcon,
  rightElement,
  className = '',
  id,
  ...rest
}) => {
  const inputId = id || React.useId();
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-medium text-slate-700">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <span className="absolute left-3 text-slate-400 pointer-events-none flex items-center">
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          className={[
            'w-full h-9 rounded-lg bg-white border text-sm text-slate-900 placeholder:text-slate-400 transition-colors',
            'focus:outline-none ring-accent',
            'disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed',
            error
              ? 'border-red-400 focus:border-red-500'
              : 'border-slate-200 hover:border-slate-300 focus:border-slate-400',
            leftIcon ? 'pl-9' : 'px-3',
            rightElement ? 'pr-9' : 'pr-3',
            className,
          ].join(' ')}
          {...rest}
        />
        {rightElement && <span className="absolute right-2.5 flex items-center">{rightElement}</span>}
      </div>
      {error ? (
        <p className="text-xs text-red-600">{error}</p>
      ) : hint ? (
        <p className="text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
};

export interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChange,
  placeholder = 'Search...',
  className = '',
}) => (
  <div className={`relative ${className}`}>
    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full h-9 pl-9 pr-8 rounded-lg bg-white border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 hover:border-slate-300 focus:outline-none ring-accent transition-colors"
    />
    {value && (
      <button
        type="button"
        aria-label="Clear search"
        onClick={() => onChange('')}
        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    )}
  </div>
);

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  options: Array<{ label: string; value: string }>;
}

export const Select: React.FC<SelectProps> = ({
  label,
  hint,
  error,
  options,
  className = '',
  id,
  ...rest
}) => {
  const selectId = id || React.useId();
  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label htmlFor={selectId} className="block text-xs font-medium text-slate-700">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={[
          'w-full h-9 px-3 rounded-lg bg-white border text-sm text-slate-900 transition-colors',
          'focus:outline-none ring-accent disabled:bg-slate-50 disabled:text-slate-400',
          error ? 'border-red-400' : 'border-slate-200 hover:border-slate-300',
          className,
        ].join(' ')}
        {...rest}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error ? (
        <p className="text-xs text-red-600">{error}</p>
      ) : hint ? (
        <p className="text-xs text-slate-500">{hint}</p>
      ) : null}
    </div>
  );
};

export interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
}

export const Toggle: React.FC<ToggleProps> = ({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    disabled={disabled}
    onClick={() => onChange(!checked)}
    className="flex items-center justify-between gap-3 text-left group disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
  >
    {(label || description) && (
      <div>
        {label && <div className="text-sm font-medium text-slate-900">{label}</div>}
        {description && <div className="text-xs text-slate-500">{description}</div>}
      </div>
    )}
    <span
      className={[
        'relative inline-flex h-5 w-9 shrink-0 rounded-full border-2 border-transparent transition-colors duration-150',
        checked ? 'bg-accent' : 'bg-slate-200 group-hover:bg-slate-300',
      ].join(' ')}
    >
      <span
        className={[
          'pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow-xs transform transition-transform duration-150',
          checked ? 'translate-x-4' : 'translate-x-0',
        ].join(' ')}
      />
    </span>
  </button>
);
