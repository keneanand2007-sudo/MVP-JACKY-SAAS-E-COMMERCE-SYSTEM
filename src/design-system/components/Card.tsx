import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hoverable?: boolean;
  onClick?: () => void;
}

const padMap = {
  none: '',
  sm: 'p-3.5',
  md: 'p-5',
  lg: 'p-6',
};

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = 'md',
  hoverable = false,
  onClick,
}) => (
  <div
    onClick={onClick}
    className={[
      'bg-white border border-slate-200/90 rounded-xl shadow-[var(--shadow-xs)]',
      hoverable ? 'hover:border-slate-300 hover:shadow-[var(--shadow-sm)] transition-all cursor-pointer' : '',
      padMap[padding],
      className,
    ].join(' ')}
  >
    {children}
  </div>
);

export interface StatCardProps {
  title: string;
  value: string | number;
  delta?: string;
  deltaType?: 'positive' | 'negative' | 'neutral';
  subtitle?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  delta,
  deltaType = 'neutral',
  subtitle,
  icon,
  onClick,
}) => (
  <Card hoverable={Boolean(onClick)} onClick={onClick} padding="md">
    <div className="flex items-start justify-between gap-3">
      <div className="space-y-1 min-w-0">
        <p className="text-xs font-medium text-slate-500 truncate">{title}</p>
        <p className="text-2xl font-bold text-slate-900 tracking-tight tabular-nums">{value}</p>
      </div>
      {icon && (
        <div className="w-9 h-9 rounded-lg bg-accent-soft text-accent flex items-center justify-center shrink-0">
          {icon}
        </div>
      )}
    </div>
    {(delta || subtitle) && (
      <div className="mt-3 flex items-center gap-2 text-xs">
        {delta && (
          <span
            className={[
              'inline-flex items-center gap-0.5 font-semibold px-1.5 py-0.5 rounded-md tabular-nums',
              deltaType === 'positive'
                ? 'bg-emerald-50 text-emerald-700'
                : deltaType === 'negative'
                ? 'bg-red-50 text-red-700'
                : 'bg-slate-100 text-slate-600',
            ].join(' ')}
          >
            {deltaType === 'positive' && <ArrowUpRight className="w-3 h-3" />}
            {deltaType === 'negative' && <ArrowDownRight className="w-3 h-3" />}
            {delta}
          </span>
        )}
        {subtitle && <span className="text-slate-500 truncate">{subtitle}</span>}
      </div>
    )}
  </Card>
);

export const SectionHeader: React.FC<{
  title: string;
  description?: string;
  action?: React.ReactNode;
  badge?: React.ReactNode;
}> = ({ title, description, action, badge }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
    <div>
      <div className="flex items-center gap-2.5 flex-wrap">
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">{title}</h1>
        {badge}
      </div>
      {description && <p className="text-sm text-slate-500 mt-0.5">{description}</p>}
    </div>
    {action && <div className="flex items-center gap-2 shrink-0 flex-wrap">{action}</div>}
  </div>
);
