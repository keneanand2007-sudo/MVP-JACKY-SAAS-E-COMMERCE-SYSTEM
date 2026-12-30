import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  DollarSign,
  Download,
  ShoppingBag,
  Store,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  LoadingSkeleton,
  MiniAreaChart,
  MiniBarChart,
  SectionHeader,
  StatCard,
  Tabs,
  useToast,
} from '../../../design-system/components';
import { DEMO_AUDIT_LOGS, DEMO_MERCHANTS, DEMO_STORES } from '../../../data/demoData';

export const AdminOverviewScreens: React.FC<{
  mode: 'dashboard' | 'analytics';
  uiState: 'ready' | 'loading' | 'empty' | 'error';
  onNavigate: (route: string) => void;
}> = ({ mode, uiState, onNavigate }) => {
  const { pushToast } = useToast();
  const [range, setRange] = useState('7d');

  const gmvSeries =
    range === '7d'
      ? [
          { label: 'Mon', value: 42100 },
          { label: 'Tue', value: 46800 },
          { label: 'Wed', value: 44300 },
          { label: 'Thu', value: 51900 },
          { label: 'Fri', value: 63400 },
          { label: 'Sat', value: 74200 },
          { label: 'Sun', value: 69800 },
        ]
      : [
          { label: 'W1', value: 285000 },
          { label: 'W2', value: 312000 },
          { label: 'W3', value: 339000 },
          { label: 'W4', value: 392500 },
        ];

  const ordersByCategory = [
    { label: 'Grocery', value: 4820 },
    { label: 'Bakery', value: 2190 },
    { label: 'Pharmacy', value: 1840 },
    { label: 'Organic', value: 1320 },
    { label: 'Pet Care', value: 890 },
  ];

  if (uiState === 'loading') {
    return (
      <div className="space-y-5">
        <LoadingSkeleton rows={4} variant="cards" />
        <LoadingSkeleton rows={5} variant="table" />
      </div>
    );
  }

  if (mode === 'analytics') {
    return (
      <div className="space-y-6">
        <SectionHeader
          title="Platform Analytics"
          description="City-wide GMV velocity, cohort retention, fulfillment SLA, and category demand."
          action={
            <>
              <Tabs
                variant="pill"
                activeId={range}
                onChange={setRange}
                items={[
                  { id: '7d', label: '7 Days' },
                  { id: '30d', label: '30 Days' },
                ]}
              />
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Download className="w-3.5 h-3.5" />}
                onClick={() => pushToast({ tone: 'success', title: 'Analytics CSV exported (Preview)' })}
              >
                Export Report
              </Button>
            </>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard title="Net Platform Take Rate" value="13.4%" delta="+0.8%" deltaType="positive" subtitle="vs last month" icon={<TrendingUp className="w-4 h-4" />} />
          <StatCard title="Avg Delivery SLA" value="13.8 min" delta="-1.2 min" deltaType="positive" subtitle="94.6% on-time" icon={<Clock className="w-4 h-4" />} />
          <StatCard title="Repeat Buyer Rate" value="68.4%" delta="+4.1%" deltaType="positive" subtitle="30-day cohort" icon={<Users className="w-4 h-4" />} />
          <StatCard title="Cancellation Rate" value="1.9%" delta="-0.3%" deltaType="positive" subtitle="Below 2.5% target" icon={<AlertTriangle className="w-4 h-4" />} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="text-sm font-bold text-slate-900">Gross Merchandise Value (GMV)</h2>
                <p className="text-xs text-slate-500">Settled orders across all active hyperlocal zones</p>
              </div>
              <Badge tone="success">+18.4% YoY</Badge>
            </div>
            <MiniAreaChart data={gmvSeries} height={210} />
          </Card>

          <Card>
            <h2 className="text-sm font-bold text-slate-900">Orders by Vertical</h2>
            <p className="text-xs text-slate-500 mb-2">Completed checkouts this period</p>
            <MiniBarChart data={ordersByCategory} height={190} />
          </Card>
        </div>

        <Card>
          <h2 className="text-sm font-bold text-slate-900 mb-3">Top Performing Zones</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { zone: 'Indiranagar Core', stores: 42, gmv: '$148,200', sla: '11.4 min', health: 'Optimal' },
              { zone: 'Koramangala 4th–8th', stores: 38, gmv: '$129,500', sla: '12.9 min', health: 'Optimal' },
              { zone: 'HSR Layout Sector 1–3', stores: 29, gmv: '$94,800', sla: '15.2 min', health: 'High Load' },
            ].map((z) => (
              <div key={z.zone} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-900">{z.zone}</span>
                  <Badge tone={z.health === 'Optimal' ? 'success' : 'warning'} dot>{z.health}</Badge>
                </div>
                <div className="flex justify-between text-xs text-slate-600 tabular-nums">
                  <span>{z.stores} active stores</span>
                  <span className="font-semibold text-slate-900">{z.gmv}</span>
                </div>
                <div className="text-[11px] text-slate-500">Median SLA: {z.sla}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Platform Control Overview"
        description="Real-time operational pulse across merchants, dark stores, shoppers, and delivery partners."
        action={
          <>
            <Button variant="outline" size="sm" onClick={() => onNavigate('analytics')}>
              Full Analytics
            </Button>
            <Button
              size="sm"
              onClick={() => onNavigate('merchant-requests')}
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Review 2 Pending Approvals
            </Button>
          </>
        }
      />

      {/* Core 6 KPIs required */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
        <StatCard
          title="Total Merchants"
          value="148"
          delta="+12%"
          deltaType="positive"
          subtitle="vs last 30d"
          icon={<Building2 className="w-4 h-4" />}
          onClick={() => onNavigate('merchants')}
        />
        <StatCard
          title="Active Stores"
          value="312"
          delta="96.4%"
          deltaType="positive"
          subtitle="online now"
          icon={<Store className="w-4 h-4" />}
          onClick={() => onNavigate('stores')}
        />
        <StatCard
          title="Total Customers"
          value="48.2K"
          delta="+2.4K"
          deltaType="positive"
          subtitle="this week"
          icon={<Users className="w-4 h-4" />}
          onClick={() => onNavigate('customers')}
        />
        <StatCard
          title="Orders (Today)"
          value="3,842"
          delta="+14.2%"
          deltaType="positive"
          subtitle="14m avg ETA"
          icon={<ShoppingBag className="w-4 h-4" />}
        />
        <StatCard
          title="Platform Revenue"
          value="$392.5K"
          delta="+18.4%"
          deltaType="positive"
          subtitle="7-day GMV"
          icon={<DollarSign className="w-4 h-4" />}
          onClick={() => onNavigate('commissions')}
        />
        <StatCard
          title="Pending Approvals"
          value="2"
          delta="SLA < 4h"
          deltaType="neutral"
          subtitle="KYC queue"
          icon={<Clock className="w-4 h-4" />}
          onClick={() => onNavigate('merchant-requests')}
        />
      </div>

      {/* Charts + Operational Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <h2 className="text-sm font-bold text-slate-900">Platform Growth & GMV</h2>
              <p className="text-xs text-slate-500">Daily transaction volume across all active zones</p>
            </div>
            <Tabs
              variant="pill"
              activeId={range}
              onChange={setRange}
              items={[
                { id: '7d', label: '7D' },
                { id: '30d', label: '30D' },
              ]}
            />
          </div>
          <MiniAreaChart data={gmvSeries} height={195} />
        </Card>

        <Card className="flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-slate-900">Operational Overview</h2>
              <Badge tone="success" dot>All Systems Nominal</Badge>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Active Riders Online', value: '184 / 210', pct: 88 },
                { label: 'Orders Delivered < 15m', value: '94.6%', pct: 95 },
                { label: 'Payment Gateway Uptime', value: '99.98%', pct: 100 },
              ].map((op) => (
                <div key={op.label} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-600">{op.label}</span>
                    <span className="font-semibold text-slate-900 tabular-nums">{op.value}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full bg-accent rounded-full" style={{ width: `${op.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 p-3 rounded-xl bg-amber-50 border border-amber-200/80 flex items-start justify-between gap-3">
            <div>
              <div className="text-xs font-semibold text-amber-950">2 Merchant KYC Reviews Due</div>
              <div className="text-[11px] text-amber-800 mt-0.5">
                GreenLeaf Organics & UrbanBowl Kitchen awaiting sign-off.
              </div>
            </div>
            <Button size="xs" variant="outline" onClick={() => onNavigate('merchant-requests')}>
              Review
            </Button>
          </div>
        </Card>
      </div>

      {/* Recent Activity & Live Store Pulse */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Activity className="w-4 h-4 text-accent" /> Recent Platform Activity
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('audit-logs')}
              className="text-xs font-medium text-accent hover:underline cursor-pointer"
            >
              View audit logs
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {DEMO_AUDIT_LOGS.map((log) => (
              <div key={log.id} className="py-2.5 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-900 truncate">{log.action}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {log.actor} · <span className="font-mono">{log.target}</span>
                  </p>
                </div>
                <Badge
                  tone={log.severity === 'critical' ? 'error' : log.severity === 'warning' ? 'warning' : 'neutral'}
                >
                  {log.timestamp.split(' ')[1]}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-slate-900">Top Active Stores Today</h2>
            <button
              type="button"
              onClick={() => onNavigate('stores')}
              className="text-xs font-medium text-accent hover:underline cursor-pointer"
            >
              All stores
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {DEMO_STORES.slice(0, 4).map((s) => (
              <div key={s.id} className="py-2.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-900 truncate">{s.name}</div>
                  <div className="text-[11px] text-slate-500">{s.city} · {s.ordersToday} orders</div>
                </div>
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="text-xs font-semibold text-slate-900 tabular-nums">
                    ${s.revenueToday.toLocaleString()}
                  </span>
                  <Badge tone={s.status === 'Open' ? 'success' : s.status === 'Paused' ? 'warning' : 'info'} dot>
                    {s.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Pending Quick Action Bar */}
      {DEMO_MERCHANTS.filter((m) => m.status === 'Pending').length > 0 && (
        <Card padding="sm" className="bg-slate-900 text-white border-slate-900">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-1">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-xs font-medium">
                Operational tip: Click any merchant, store, or rider row in directory tables to inspect full details in a slide-over drawer.
              </span>
            </div>
            <Button size="xs" variant="outline" onClick={() => onNavigate('merchants')}>
              Open Directory
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};
