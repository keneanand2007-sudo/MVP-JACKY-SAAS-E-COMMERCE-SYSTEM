import React, { useEffect, useMemo, useState } from 'react';
import {
  Bike,
  Command,
  Palette,
  Search,
  ShieldCheck,
  ShoppingBag,
  Store,
  X,
} from 'lucide-react';
import { AppId } from '../design-system/DesignSystemShowcase';
import { ADMIN_SCREEN_LIST } from '../apps/admin/AdminApp';
import { MERCHANT_SCREEN_LIST } from '../apps/merchant/MerchantApp';
import { CUSTOMER_SCREEN_LIST } from '../apps/customer/CustomerApp';
import { DELIVERY_SCREEN_LIST } from '../apps/delivery/DeliveryApp';

export type UiSimState = 'ready' | 'loading' | 'empty' | 'error';

export const EcosystemSwitcher: React.FC<{
  activeApp: AppId;
  activeRoute: string;
  uiState: UiSimState;
  onUiStateChange: (s: UiSimState) => void;
  onSwitch: (app: AppId, route?: string) => void;
  paletteOpen: boolean;
  onPaletteOpenChange: (open: boolean) => void;
}> = ({
  activeApp,
  activeRoute,
  uiState,
  onUiStateChange,
  onSwitch,
  paletteOpen,
  onPaletteOpenChange,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onPaletteOpenChange(!paletteOpen);
      }
      if (e.key === 'Escape' && paletteOpen) {
        onPaletteOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [paletteOpen, onPaletteOpenChange]);

  const apps: Array<{ id: AppId; label: string; icon: React.ReactNode; dot: string }> = [
    { id: 'design-system', label: 'Design System', icon: <Palette className="w-3.5 h-3.5" />, dot: 'bg-slate-400' },
    { id: 'admin', label: 'Jacky Admin', icon: <ShieldCheck className="w-3.5 h-3.5" />, dot: 'bg-indigo-500' },
    { id: 'merchant', label: 'Merchant Panel', icon: <Store className="w-3.5 h-3.5" />, dot: 'bg-emerald-500' },
    { id: 'customer', label: 'Quickery Customer', icon: <ShoppingBag className="w-3.5 h-3.5" />, dot: 'bg-orange-500' },
    { id: 'delivery', label: 'Quickery Delivery', icon: <Bike className="w-3.5 h-3.5" />, dot: 'bg-amber-500' },
  ];

  const allScreens = useMemo(() => {
    const list: Array<{ app: AppId; appLabel: string; id: string; label: string }> = [
      { app: 'design-system', appLabel: 'Design System', id: 'tokens', label: 'Unified Design System & Tokens' },
      ...ADMIN_SCREEN_LIST.map((s) => ({ app: 'admin' as const, appLabel: 'Jacky Admin', ...s })),
      ...MERCHANT_SCREEN_LIST.map((s) => ({ app: 'merchant' as const, appLabel: 'Merchant Panel', ...s })),
      ...CUSTOMER_SCREEN_LIST.map((s) => ({ app: 'customer' as const, appLabel: 'Quickery Customer', ...s })),
      ...DELIVERY_SCREEN_LIST.map((s) => ({ app: 'delivery' as const, appLabel: 'Quickery Delivery', ...s })),
    ];
    if (!query.trim()) return list;
    const q = query.toLowerCase();
    return list.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.appLabel.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <div className="sticky top-0 z-40 h-11 bg-slate-950 text-white border-b border-slate-800 px-3 sm:px-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-extrabold tracking-wider text-slate-400 mr-2 hidden md:inline shrink-0">
            JACKY-SAAS
          </span>
          {apps.map((a) => {
            const active = a.id === activeApp;
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => onSwitch(a.id)}
                className={[
                  'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer shrink-0',
                  active
                    ? 'bg-white text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800',
                ].join(' ')}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${a.dot}`} />
                {a.icon}
                <span>{a.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {activeApp !== 'design-system' && activeApp !== 'delivery' && (
            <div className="hidden xl:flex items-center gap-1 bg-slate-900 border border-slate-800 rounded-lg p-0.5 text-[11px]">
              <span className="px-1.5 text-slate-400">State:</span>
              {(['ready', 'loading', 'empty', 'error'] as UiSimState[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => onUiStateChange(st)}
                  className={[
                    'px-2 py-0.5 rounded-md capitalize cursor-pointer',
                    uiState === st ? 'bg-slate-700 text-white font-semibold' : 'text-slate-400 hover:text-white',
                  ].join(' ')}
                >
                  {st}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => onPaletteOpenChange(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-200 cursor-pointer"
          >
            <Command className="w-3 h-3 text-slate-400" />
            <span className="hidden sm:inline">All Screens</span>
            <span className="text-[10px] font-mono text-slate-400">105</span>
          </button>
        </div>
      </div>

      {/* Screen Explorer Palette */}
      {paletteOpen && (
        <div className="fixed inset-0 z-[90] flex items-start justify-center pt-16 p-4">
          <div className="fixed inset-0 bg-slate-950/55 backdrop-blur-[1px]" onClick={() => onPaletteOpenChange(false)} />
          <div className="relative z-10 w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[75vh]">
            <div className="p-3.5 border-b border-slate-200 flex items-center gap-2.5">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search any of 105 screens across Admin, Merchant, Customer, Delivery..."
                className="flex-1 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onPaletteOpenChange(false)}
                className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-y-auto divide-y divide-slate-100 p-2">
              {allScreens.map((s) => {
                const isCurrent = s.app === activeApp && (s.id === activeRoute || (s.app === 'design-system' && activeApp === 'design-system'));
                return (
                  <button
                    key={`${s.app}:${s.id}`}
                    type="button"
                    onClick={() => {
                      onSwitch(s.app, s.id);
                      onPaletteOpenChange(false);
                    }}
                    className={[
                      'w-full px-3 py-2.5 rounded-xl flex items-center justify-between text-left text-xs transition-colors cursor-pointer',
                      isCurrent ? 'bg-indigo-50 text-indigo-900 font-semibold' : 'hover:bg-slate-50 text-slate-800',
                    ].join(' ')}
                  >
                    <span className="font-medium">{s.label}</span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[11px] font-medium text-slate-600">
                      {s.appLabel}
                    </span>
                  </button>
                );
              })}
              {allScreens.length === 0 && (
                <div className="py-8 text-center text-xs text-slate-500">No screens match "{query}".</div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
