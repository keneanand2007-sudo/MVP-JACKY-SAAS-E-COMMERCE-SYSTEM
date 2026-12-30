import React from 'react';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

export const Breadcrumbs: React.FC<{ items: BreadcrumbItem[]; className?: string }> = ({
  items,
  className = '',
}) => (
  <nav aria-label="Breadcrumb" className={`flex items-center gap-1.5 text-xs text-slate-500 mb-3 ${className}`}>
    {items.map((item, idx) => {
      const isLast = idx === items.length - 1;
      return (
        <React.Fragment key={`${item.label}-${idx}`}>
          {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />}
          {item.onClick && !isLast ? (
            <button
              type="button"
              onClick={item.onClick}
              className="hover:text-slate-900 font-medium transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ) : (
            <span className={isLast ? 'text-slate-900 font-semibold' : ''}>{item.label}</span>
          )}
        </React.Fragment>
      );
    })}
  </nav>
);
