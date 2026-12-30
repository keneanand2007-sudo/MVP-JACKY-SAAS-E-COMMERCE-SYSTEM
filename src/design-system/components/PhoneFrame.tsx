import React from 'react';
import { Monitor, Smartphone } from 'lucide-react';

export type ViewportMode = 'mobile' | 'desktop';

export const PhoneFrame: React.FC<{
  mode: ViewportMode;
  onModeChange: (m: ViewportMode) => void;
  title: string;
  subtitle?: string;
  highContrast?: boolean;
  extraControls?: React.ReactNode;
  children: React.ReactNode;
  bottomNav?: React.ReactNode;
}> = ({
  mode,
  onModeChange,
  title,
  subtitle,
  highContrast = false,
  extraControls,
  children,
  bottomNav,
}) => {
  return (
    <div className="min-h-[calc(100vh-2.75rem)] bg-slate-100/80 py-4 px-3 sm:px-6 flex flex-col items-center">
      {/* Viewport Toolbar */}
      <div className="w-full max-w-5xl mb-4 flex flex-wrap items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl px-4 py-2.5 shadow-xs">
        <div className="flex items-center gap-2.5">
          <span className="text-xs font-bold text-slate-900">{title}</span>
          {subtitle && <span className="text-xs text-slate-500 hidden sm:inline">· {subtitle}</span>}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {extraControls}
          <div className="inline-flex items-center p-0.5 bg-slate-100 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => onModeChange('mobile')}
              className={[
                'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors',
                mode === 'mobile' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800',
              ].join(' ')}
            >
              <Smartphone className="w-3.5 h-3.5" />
              Mobile
            </button>
            <button
              type="button"
              onClick={() => onModeChange('desktop')}
              className={[
                'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition-colors',
                mode === 'desktop' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800',
              ].join(' ')}
            >
              <Monitor className="w-3.5 h-3.5" />
              Responsive Desktop
            </button>
          </div>
        </div>
      </div>

      {/* App Container */}
      {mode === 'mobile' ? (
        <div
          className={[
            'w-full max-w-[400px] h-[760px] rounded-[2.25rem] border-[6px] border-slate-900 shadow-2xl overflow-hidden flex flex-col relative transition-colors',
            highContrast ? 'bg-white text-slate-950' : 'bg-slate-50 text-slate-900',
          ].join(' ')}
        >
          {/* Phone Notch Bar */}
          <div className="h-6 bg-slate-900 text-white px-6 flex items-center justify-between text-[10px] font-medium shrink-0">
            <span>9:41</span>
            <span className="w-16 h-3 bg-black rounded-full" />
            <span>5G · 94%</span>
          </div>
          <div className="flex-1 overflow-y-auto">{children}</div>
          {bottomNav && <div className="shrink-0">{bottomNav}</div>}
        </div>
      ) : (
        <div
          className={[
            'w-full max-w-5xl min-h-[720px] rounded-2xl border border-slate-200 shadow-lg overflow-hidden flex flex-col',
            highContrast ? 'bg-white text-slate-950' : 'bg-slate-50 text-slate-900',
          ].join(' ')}
        >
          <div className="flex-1 overflow-y-auto">{children}</div>
          {bottomNav && <div className="shrink-0">{bottomNav}</div>}
        </div>
      )}
    </div>
  );
};
