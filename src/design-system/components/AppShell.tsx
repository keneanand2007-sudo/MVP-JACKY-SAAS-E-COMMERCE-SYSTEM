import React, { useState } from 'react';
import { Bell, ChevronDown, Menu, Search, X } from 'lucide-react';
import { DemoDataTag } from './Badge';

export interface NavGroup {
  label: string;
  items: Array<{
    id: string;
    label: string;
    icon: React.ReactNode;
    badge?: string | number;
  }>;
}

export interface AppShellProps {
  brandName: string;
  brandSubtitle: string;
  brandIcon: React.ReactNode;
  navGroups: NavGroup[];
  activeRoute: string;
  onNavigate: (route: string) => void;
  userName: string;
  userRole: string;
  topBarExtra?: React.ReactNode;
  unreadNotifications?: number;
  onNotificationsClick?: () => void;
  onProfileClick?: () => void;
  onQuickSearch?: () => void;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  brandName,
  brandSubtitle,
  brandIcon,
  navGroups,
  activeRoute,
  onNavigate,
  userName,
  userRole,
  topBarExtra,
  unreadNotifications = 0,
  onNotificationsClick,
  onProfileClick,
  onQuickSearch,
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200/90">
      <div className="h-14 px-4 border-b border-slate-100 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-accent text-white flex items-center justify-center shrink-0 shadow-xs">
            {brandIcon}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-slate-900 truncate">{brandName}</div>
            <div className="text-[11px] text-slate-500 truncate">{brandSubtitle}</div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="px-2.5 mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active = item.id === activeRoute;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onNavigate(item.id);
                      setMobileOpen(false);
                    }}
                    className={[
                      'w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors cursor-pointer text-left',
                      active
                        ? 'bg-accent-soft text-accent font-semibold'
                        : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900',
                    ].join(' ')}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span className={active ? 'text-accent' : 'text-slate-400'}>{item.icon}</span>
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span
                        className={[
                          'px-1.5 py-0.5 rounded-full text-[10px] font-semibold tabular-nums shrink-0',
                          active
                            ? 'bg-accent text-white'
                            : 'bg-slate-100 text-slate-600',
                        ].join(' ')}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-slate-100 shrink-0">
        <button
          type="button"
          onClick={onProfileClick}
          className="w-full flex items-center justify-between gap-2 p-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer text-left"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-slate-900 text-white text-xs font-semibold flex items-center justify-center shrink-0">
              {userName
                .split(' ')
                .map((n) => n[0])
                .join('')
                .slice(0, 2)}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-slate-900 truncate">{userName}</div>
              <div className="text-[11px] text-slate-500 truncate">{userRole}</div>
            </div>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[var(--bg-canvas)]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-11 h-[calc(100vh-2.75rem)]">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-950/40" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 w-68 max-w-[85vw] h-full">{sidebarContent}</div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-11 z-20 h-14 bg-white/95 backdrop-blur border-b border-slate-200/90 px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
              aria-label="Open navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={onQuickSearch}
              className="hidden sm:flex items-center gap-2 h-8 px-3 rounded-lg bg-slate-100/80 hover:bg-slate-100 border border-slate-200/80 text-xs text-slate-500 w-56 md:w-72 justify-between cursor-pointer transition-colors"
            >
              <span className="flex items-center gap-2">
                <Search className="w-3.5 h-3.5 text-slate-400" />
                <span>Jump to screen or action...</span>
              </span>
              <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white border border-slate-200 rounded text-slate-500">
                ⌘K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            {topBarExtra}
            <div className="hidden md:block">
              <DemoDataTag />
            </div>
            {onNotificationsClick && (
              <button
                type="button"
                onClick={onNotificationsClick}
                className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifications > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
                )}
              </button>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
};
