import React from 'react';
import { AlertCircle, CheckCircle2, Inbox, RefreshCw } from 'lucide-react';
import { Button } from './Button';

export const LoadingSkeleton: React.FC<{ rows?: number; variant?: 'table' | 'cards' }> = ({
  rows = 5,
  variant = 'table',
}) => {
  if (variant === 'cards') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-pulse">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="h-3 w-24 bg-slate-200 rounded" />
            <div className="h-7 w-32 bg-slate-200 rounded" />
            <div className="h-3 w-20 bg-slate-100 rounded" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 animate-pulse">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="h-4 w-40 bg-slate-200 rounded" />
        <div className="h-4 w-24 bg-slate-100 rounded" />
      </div>
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 py-2">
          <div className="h-8 w-8 bg-slate-200 rounded-lg shrink-0" />
          <div className="flex-1 space-y-1.5">
            <div className="h-3.5 w-1/3 bg-slate-200 rounded" />
            <div className="h-3 w-1/4 bg-slate-100 rounded" />
          </div>
          <div className="h-5 w-16 bg-slate-100 rounded-full" />
        </div>
      ))}
    </div>
  );
};

export const EmptyState: React.FC<{
  icon?: React.ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({ icon, title, description, actionLabel, onAction }) => (
  <div className="bg-white border border-dashed border-slate-300 rounded-xl p-10 text-center flex flex-col items-center justify-center">
    <div className="w-11 h-11 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mb-3">
      {icon || <Inbox className="w-5 h-5" />}
    </div>
    <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
    <p className="text-xs text-slate-500 mt-1 max-w-sm">{description}</p>
    {actionLabel && onAction && (
      <Button variant="outline" size="sm" onClick={onAction} className="mt-4">
        {actionLabel}
      </Button>
    )}
  </div>
);

export const ErrorState: React.FC<{
  title?: string;
  description?: string;
  onRetry?: () => void;
}> = ({
  title = 'Unable to load preview records',
  description = 'Simulated network timeout while fetching UI preview data. Try retrying the request.',
  onRetry,
}) => (
  <div className="bg-red-50/50 border border-red-200 rounded-xl p-8 text-center flex flex-col items-center justify-center">
    <div className="w-11 h-11 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-3">
      <AlertCircle className="w-5 h-5" />
    </div>
    <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
    <p className="text-xs text-slate-600 mt-1 max-w-sm">{description}</p>
    {onRetry && (
      <Button
        variant="outline"
        size="sm"
        leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
        onClick={onRetry}
        className="mt-4"
      >
        Retry
      </Button>
    )}
  </div>
);

export const SuccessBanner: React.FC<{
  title: string;
  description?: string;
  action?: React.ReactNode;
}> = ({ title, description, action }) => (
  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center justify-between gap-3">
    <div className="flex items-start gap-3">
      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
      <div>
        <p className="text-sm font-semibold text-emerald-950">{title}</p>
        {description && <p className="text-xs text-emerald-800 mt-0.5">{description}</p>}
      </div>
    </div>
    {action}
  </div>
);
