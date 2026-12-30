import React from 'react';

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'error' | 'info';

export interface BadgeProps {
  tone?: BadgeTone;
  dot?: boolean;
  size?: 'sm' | 'md';
  children: React.ReactNode;
  className?: string;
}

const toneStyles: Record<BadgeTone, string> = {
  neutral: 'bg-slate-100 text-slate-700 border-slate-200',
  accent: 'bg-accent-soft text-accent border-indigo-200/60',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-800 border-amber-200',
  error: 'bg-red-50 text-red-700 border-red-200',
  info: 'bg-blue-50 text-blue-700 border-blue-200',
};

const dotColors: Record<BadgeTone, string> = {
  neutral: 'bg-slate-500',
  accent: 'bg-accent',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  error: 'bg-red-500',
  info: 'bg-blue-500',
};

export const Badge: React.FC<BadgeProps> = ({
  tone = 'neutral',
  dot = false,
  size = 'sm',
  children,
  className = '',
}) => {
  return (
    <span
      className={[
        'inline-flex items-center gap-1.5 font-medium border rounded-full whitespace-nowrap',
        size === 'sm' ? 'px-2 py-0.5 text-[11px] leading-4' : 'px-2.5 py-1 text-xs leading-4',
        toneStyles[tone],
        className,
      ].join(' ')}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColors[tone]}`} />}
      {children}
    </span>
  );
};

export const DemoDataTag: React.FC<{ label?: string }> = ({ label = 'UI Preview · Demo Data' }) => (
  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-slate-900/5 border border-slate-200/80 text-[11px] font-medium text-slate-600">
    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
    {label}
  </span>
);
