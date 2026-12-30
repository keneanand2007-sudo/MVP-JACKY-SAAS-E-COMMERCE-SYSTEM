import React from 'react';

export interface TabItem {
  id: string;
  label: string;
  count?: number;
  icon?: React.ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  variant?: 'underline' | 'pill';
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  items,
  activeId,
  onChange,
  variant = 'underline',
  className = '',
}) => {
  if (variant === 'pill') {
    return (
      <div className={`inline-flex items-center gap-1 p-1 bg-slate-100 rounded-xl ${className}`}>
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={[
                'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer',
                active
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900',
              ].join(' ')}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.count !== undefined && (
                <span
                  className={[
                    'px-1.5 py-0.2 rounded-full text-[10px] font-semibold tabular-nums',
                    active ? 'bg-accent-soft text-accent' : 'bg-slate-200/80 text-slate-600',
                  ].join(' ')}
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`border-b border-slate-200 flex items-center gap-6 overflow-x-auto ${className}`}>
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={[
              'relative inline-flex items-center gap-2 py-2.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer',
              active ? 'text-accent' : 'text-slate-500 hover:text-slate-800',
            ].join(' ')}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.count !== undefined && (
              <span
                className={[
                  'px-1.5 py-0.5 rounded-full text-[11px] font-semibold tabular-nums',
                  active ? 'bg-accent-soft text-accent' : 'bg-slate-100 text-slate-600',
                ].join(' ')}
              >
                {item.count}
              </span>
            )}
            {active && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full" />
            )}
          </button>
        );
      })}
    </div>
  );
};
