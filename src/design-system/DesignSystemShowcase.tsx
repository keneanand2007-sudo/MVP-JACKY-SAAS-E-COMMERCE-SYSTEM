import React, { useState } from 'react';
import {
  ArrowRight,
  Bike,
  Check,
  Layers,
  LayoutDashboard,
  Palette,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Type,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  ConfirmDialog,
  DemoDataTag,
  Drawer,
  EmptyState,
  ErrorState,
  Input,
  LoadingSkeleton,
  SectionHeader,
  Select,
  StatCard,
  SuccessBanner,
  Tabs,
  Toggle,
  Tooltip,
  useToast,
} from './components';

export type AppId = 'design-system' | 'admin' | 'merchant' | 'customer' | 'delivery';

export const DesignSystemShowcase: React.FC<{
  onLaunchApp: (app: AppId) => void;
}> = ({ onLaunchApp }) => {
  const { pushToast } = useToast();
  const [activeTab, setActiveTab] = useState('overview');
  const [toggleVal, setToggleVal] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const appCards: Array<{
    id: AppId;
    name: string;
    role: string;
    accent: string;
    accentHex: string;
    screensCount: string;
    icon: React.ReactNode;
    description: string;
  }> = [
    {
      id: 'admin',
      name: 'Jacky Admin',
      role: 'Platform Control Panel · Desktop-first',
      accent: 'bg-indigo-600',
      accentHex: '#4F46E5',
      screensCount: '22 Screens',
      icon: <ShieldCheck className="w-5 h-5" />,
      description:
        'Enterprise control center for MFA auth, merchant approvals, stores, customers, riders, RBAC, commissions, plans, and audit logs.',
    },
    {
      id: 'merchant',
      name: 'Merchant / Store Panel',
      role: 'Store Operations · Desktop & Tablet',
      accent: 'bg-emerald-600',
      accentHex: '#059669',
      screensCount: '32 Screens',
      icon: <Store className="w-5 h-5" />,
      description:
        'Operational cockpit for onboarding, multi-branch switching, live incoming orders, prep queues, catalogue, variants, inventory & payouts.',
    },
    {
      id: 'customer',
      name: 'Quickery Customer',
      role: 'Hyperlocal PWA · Mobile-first',
      accent: 'bg-orange-600',
      accentHex: '#EA580C',
      screensCount: '31 Screens',
      icon: <ShoppingBag className="w-5 h-5" />,
      description:
        'High-craft commerce storefront with splash, OTP login, location discovery, rich product variants/add-ons, cart, checkout & live tracking.',
    },
    {
      id: 'delivery',
      name: 'Quickery Delivery',
      role: 'Rider Operations · Mobile Outdoor UI',
      accent: 'bg-amber-600',
      accentHex: '#D97706',
      screensCount: '20 Screens',
      icon: <Bike className="w-5 h-5" />,
      description:
        'Fast outdoor-readable rider workflow with large touch targets, online toggle, request timer, pickup verification, route, OTP & POD.',
    },
  ];

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-8 space-y-8" data-app-theme="admin">
      {/* Hero Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-[var(--shadow-sm)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge tone="accent" dot>
                JACKY-SAAS Design System v1.0
              </Badge>
              <DemoDataTag label="UI/UX Architecture · 105 Connected Screens" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Unified Hyperlocal Commerce Design Ecosystem
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              One cohesive foundation powering four distinct products — engineered for operational
              clarity, crisp hairline hierarchy, accessible contrast, and zero dead controls.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 shrink-0">
            <StatCard title="Total Modules" value="105" subtitle="Across 4 apps" />
            <StatCard title="Base Grid" value="4 px" subtitle="WCAG AA Contrast" />
          </div>
        </div>

        {/* App Launchers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-7">
          {appCards.map((app) => (
            <div
              key={app.id}
              onClick={() => onLaunchApp(app.id)}
              className="group border border-slate-200 hover:border-slate-300 rounded-xl p-4 bg-slate-50/40 hover:bg-white transition-all cursor-pointer flex flex-col justify-between shadow-[var(--shadow-xs)] hover:shadow-[var(--shadow-md)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className={`w-9 h-9 rounded-lg ${app.accent} text-white flex items-center justify-center`}>
                    {app.icon}
                  </div>
                  <Badge tone="neutral">{app.screensCount}</Badge>
                </div>
                <h2 className="text-base font-bold text-slate-900">{app.name}</h2>
                <p className="text-[11px] font-medium text-slate-500 mt-0.5">{app.role}</p>
                <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">{app.description}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs font-semibold text-slate-900">
                <span>Open Interactive App</span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 group-hover:text-slate-900 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Design System Explorer Tabs */}
      <Tabs
        activeId={activeTab}
        onChange={setActiveTab}
        items={[
          { id: 'overview', label: 'Color & Brand Tokens', icon: <Palette className="w-4 h-4" /> },
          { id: 'typography', label: 'Typography & Scale', icon: <Type className="w-4 h-4" /> },
          { id: 'components', label: 'Interactive Components', icon: <Layers className="w-4 h-4" /> },
          { id: 'states', label: 'States & Breakpoints', icon: <Sparkles className="w-4 h-4" /> },
        ]}
      />

      {activeTab === 'overview' && (
        <div className="space-y-6">
          <SectionHeader
            title="Color System & Application Accents"
            description="Shared neutral slate surfaces paired with distinct per-app accent tokens for instant product recognition."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Jacky Admin', hex: '#4F46E5', tint: '#EEF2FF', desc: 'Enterprise Indigo · Control & Governance' },
              { name: 'Merchant Panel', hex: '#059669', tint: '#ECFDF5', desc: 'Operations Emerald · Commerce & Inventory' },
              { name: 'Quickery Customer', hex: '#EA580C', tint: '#FFF7ED', desc: 'Hyperlocal Coral · Discovery & Checkout' },
              { name: 'Quickery Delivery', hex: '#D97706', tint: '#FFFBEB', desc: 'High-Vis Amber · Outdoor Rider Ops' },
            ].map((c) => (
              <Card key={c.name} padding="md">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-xl shadow-xs" style={{ backgroundColor: c.hex }} />
                  <div className="w-12 h-12 rounded-xl border border-slate-200" style={{ backgroundColor: c.tint }} />
                </div>
                <p className="text-sm font-bold text-slate-900">{c.name}</p>
                <p className="text-xs font-mono text-slate-500 mt-0.5">
                  {c.hex} · {c.tint}
                </p>
                <p className="text-xs text-slate-600 mt-1.5">{c.desc}</p>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <h3 className="text-sm font-bold text-slate-900 mb-3">Neutral Slate Scale</h3>
              <div className="grid grid-cols-6 gap-2 text-center">
                {[
                  { label: 'Canvas', hex: '#F8FAFC', dark: false },
                  { label: 'Surface', hex: '#FFFFFF', dark: false },
                  { label: 'Border', hex: '#E2E8F0', dark: false },
                  { label: 'Muted', hex: '#64748B', dark: true },
                  { label: 'Body', hex: '#475569', dark: true },
                  { label: 'Ink', hex: '#0F172A', dark: true },
                ].map((s) => (
                  <div key={s.label} className="space-y-1.5">
                    <div
                      className="h-12 rounded-lg border border-slate-200"
                      style={{ backgroundColor: s.hex }}
                    />
                    <div className="text-[11px] font-semibold text-slate-800">{s.label}</div>
                    <div className="text-[10px] font-mono text-slate-500">{s.hex}</div>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="text-sm font-bold text-slate-900 mb-3">Semantic Status Tokens</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: 'Success', tone: 'success' as const, hex: '#059669' },
                  { label: 'Warning', tone: 'warning' as const, hex: '#D97706' },
                  { label: 'Error', tone: 'error' as const, hex: '#DC2626' },
                  { label: 'Info', tone: 'info' as const, hex: '#2563EB' },
                ].map((st) => (
                  <div key={st.label} className="p-3 rounded-xl border border-slate-200 space-y-2">
                    <Badge tone={st.tone} dot>
                      {st.label}
                    </Badge>
                    <p className="text-[11px] font-mono text-slate-500">{st.hex}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'typography' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <Card className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Typography Scale</h3>
            <div className="divide-y divide-slate-100">
              {[
                { name: 'Display / Page Hero', spec: '30px · 800 · Plus Jakarta Sans', sample: 'Platform Control Center', cls: 'text-3xl font-extrabold' },
                { name: 'H1 / Section Title', spec: '20px · 700 · Plus Jakarta Sans', sample: 'Merchant Onboarding Queue', cls: 'text-xl font-bold' },
                { name: 'H2 / Card Heading', spec: '16px · 600 · Plus Jakarta Sans', sample: 'Live Order Preparation', cls: 'text-base font-semibold' },
                { name: 'Body / Table Cell', spec: '14px · 400 · Inter', sample: 'Verified hyperlocal fulfillment within 14 mins.', cls: 'text-sm' },
                { name: 'Caption / Label', spec: '12px · 500 · Inter', sample: 'Updated 2 minutes ago · Store #STR-104', cls: 'text-xs font-medium text-slate-500' },
                { name: 'Mono / ID & OTP', spec: '13px · 500 · JetBrains Mono', sample: 'ORD-98412 · OTP 4829 · $142.50', cls: 'text-[13px] font-mono tabular-nums' },
              ].map((t) => (
                <div key={t.name} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold text-slate-700">{t.name}</div>
                    <div className="text-[11px] font-mono text-slate-400">{t.spec}</div>
                  </div>
                  <div className={t.cls}>{t.sample}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Spacing, Radii & Elevation</h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-600">Base Spacing Grid</span>
                <span className="font-mono font-semibold">4px / 8px / 16px / 24px</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-600">Inputs & Buttons</span>
                <span className="font-mono font-semibold">radius-lg (8px–12px)</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-600">Cards & Tables</span>
                <span className="font-mono font-semibold">radius-xl (12px)</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-600">Modals & Mobile Sheets</span>
                <span className="font-mono font-semibold">radius-2xl (16px–20px)</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-600">Touch Target (Mobile)</span>
                <span className="font-mono font-semibold">min 44px × 44px</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'components' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Buttons, Badges & Overlays</h3>
            <div className="flex flex-wrap gap-2">
              <Button variant="primary">Primary Action</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
              <Button variant="primary" loading>
                Saving
              </Button>
              <Button variant="outline" disabled>
                Disabled
              </Button>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <Badge tone="accent" dot>Active Store</Badge>
              <Badge tone="success" dot>Approved</Badge>
              <Badge tone="warning" dot>Pending KYC</Badge>
              <Badge tone="error" dot>Suspended</Badge>
              <Badge tone="info" dot>In Transit</Badge>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setDrawerOpen(true)}>
                Open Detail Drawer
              </Button>
              <Button variant="outline" size="sm" onClick={() => setConfirmOpen(true)}>
                Open Confirm Dialog
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  pushToast({
                    tone: 'success',
                    title: 'Design System Toast',
                    description: 'Changes previewed cleanly without modifying backend state.',
                  })
                }
              >
                Trigger Toast
              </Button>
              <Tooltip content="Accessible focus & hover tooltip">
                <Button variant="ghost" size="sm">
                  Hover Tooltip
                </Button>
              </Tooltip>
            </div>
          </Card>

          <Card className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Form Controls & Validation States</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input label="Store Display Name" defaultValue="FreshBasket Downtown" hint="Visible to Quickery shoppers" />
              <Input label="Commission Rate (%)" defaultValue="140" error="Must be between 0% and 35%" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
              <Select
                label="Settlement Cycle"
                options={[
                  { label: 'Daily Instant Payout', value: 'daily' },
                  { label: 'Weekly (Every Monday)', value: 'weekly' },
                ]}
              />
              <div className="p-2.5 rounded-lg border border-slate-200">
                <Toggle
                  checked={toggleVal}
                  onChange={setToggleVal}
                  label="Accepting Express Orders"
                  description="Auto-pauses when queue > 15"
                />
              </div>
            </div>
          </Card>
        </div>
      )}

      {activeTab === 'states' && (
        <div className="space-y-5">
          <SuccessBanner
            title="All UX feedback states standardized"
            description="Every table, storefront feed, and operational queue ships with Loading Skeletons, Empty States, Error Recovery, and Success Confirmation."
            action={
              <Badge tone="success">
                <Check className="w-3 h-3" /> Verified
              </Badge>
            }
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <LoadingSkeleton rows={3} variant="table" />
            <EmptyState
              title="No pending merchant requests"
              description="All onboarding applications for this region have been reviewed."
              actionLabel="View Approved Merchants"
              onAction={() => onLaunchApp('admin')}
            />
            <ErrorState
              title="Preview connection interrupted"
              description="Simulated error state demonstrating clear retry recovery."
              onRetry={() => pushToast({ tone: 'info', title: 'Retry triggered' })}
            />
          </div>
          <Card>
            <h3 className="text-sm font-bold text-slate-900 mb-3">Responsive Breakpoints Matrix</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {[
                { bp: 'Mobile (< 640px)', rule: 'Single column, bottom nav bars, 44px+ touch targets, bottom drawers.' },
                { bp: 'Tablet (640px – 1023px)', rule: 'Collapsible drawer sidebar, 2-column KPIs, horizontal scroll tables.' },
                { bp: 'Desktop (1024px – 1279px)', rule: 'Persistent 256px sidebar, multi-column operational views.' },
                { bp: 'Wide SaaS (1280px+)', rule: '1440px max container, side-by-side detail drawers & analytics.' },
              ].map((b) => (
                <div key={b.bp} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="font-semibold text-slate-900">{b.bp}</div>
                  <div className="text-slate-600 mt-1">{b.rule}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title="Detail Drawer Pattern"
        subtitle="Non-disruptive contextual inspection without losing table scroll position"
        headerBadge={<Badge tone="accent">Standard</Badge>}
      >
        <p className="text-sm text-slate-600 leading-relaxed">
          Jacky Admin and Merchant Panel use right-aligned drawers for inspecting merchant KYC
          documents, order timelines, and store settings while keeping the primary workspace intact.
        </p>
      </Drawer>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => pushToast({ tone: 'success', title: 'Confirmed action' })}
        title="Confirm Action Pattern"
        message="High-impact actions like suspending a store or rejecting a merchant require explicit confirmation."
        confirmLabel="Proceed"
      />
    </div>
  );
};
