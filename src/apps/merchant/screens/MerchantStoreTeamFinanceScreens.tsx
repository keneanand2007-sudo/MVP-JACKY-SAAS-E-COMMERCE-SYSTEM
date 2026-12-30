import React, { useState } from 'react';
import {
  Bell,
  Clock,
  DollarSign,
  Download,
  MailPlus,
  MapPin,
  Plus,
  Power,
  Shield,
  Store,
  UserPlus,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  DataTable,
  Input,
  MiniAreaChart,
  Modal,
  SectionHeader,
  Select,
  StatCard,
  Tabs,
  Toggle,
  useToast,
} from '../../../design-system/components';
import { DEMO_STORES } from '../../../data/demoData';

export type MerchantStoreTeamRoute =
  | 'store-profile'
  | 'store-timings'
  | 'operating-status'
  | 'branches'
  | 'employees'
  | 'invitations'
  | 'roles'
  | 'earnings'
  | 'reports'
  | 'notifications'
  | 'settings';

export const MerchantStoreTeamFinanceScreens: React.FC<{
  route: MerchantStoreTeamRoute;
  storeOnline: boolean;
  onToggleStoreOnline: (v: boolean) => void;
  uiState: 'ready' | 'loading' | 'empty' | 'error';
  onNavigate: (r: string) => void;
}> = ({ route, storeOnline, onToggleStoreOnline, uiState, onNavigate }) => {
  const { pushToast } = useToast();
  const [inviteOpen, setInviteOpen] = useState(false);
  const [expressMode, setExpressMode] = useState(true);
  const [autoAccept, setAutoAccept] = useState(false);
  const [busyMode, setBusyMode] = useState(false);

  if (route === 'store-profile') {
    return (
      <div className="space-y-5 max-w-3xl">
        <SectionHeader
          title="Store Profile"
          description="Public storefront details, delivery radius, and customer contact details."
          action={
            <Button size="sm" onClick={() => pushToast({ tone: 'success', title: 'Store profile saved (Preview)' })}>
              Save Profile
            </Button>
          }
        />
        <Card className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Store Display Name" defaultValue="FreshBasket — Indiranagar 100ft" />
            <Input label="Store Code" defaultValue="STR-201" className="font-mono" />
            <Input label="Store Phone" defaultValue="+91 80 4112 9900" />
            <Input label="Delivery Radius (km)" defaultValue="4.5" />
            <Input label="Street Address" defaultValue="412, 100 Feet Road, Indiranagar, Bengaluru" className="sm:col-span-2" />
          </div>
        </Card>
      </div>
    );
  }

  if (route === 'store-timings') {
    const days = [
      { day: 'Monday – Friday', open: '07:00', close: '23:00', active: true },
      { day: 'Saturday', open: '07:00', close: '23:30', active: true },
      { day: 'Sunday', open: '08:00', close: '22:30', active: true },
    ];
    return (
      <div className="space-y-5 max-w-3xl">
        <SectionHeader
          title="Store Timings"
          description="Define operating hours and last-order cutoff windows."
          action={
            <Button size="sm" onClick={() => pushToast({ tone: 'success', title: 'Store schedule updated (Preview)' })}>
              Save Schedule
            </Button>
          }
        />
        <Card className="space-y-3">
          {days.map((d) => (
            <div key={d.day} className="p-3 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-accent" />
                <span className="text-sm font-semibold text-slate-900">{d.day}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="px-2.5 py-1 rounded-lg bg-slate-100">{d.open}</span>
                <span className="text-slate-400">to</span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100">{d.close}</span>
                <Badge tone="success">Open</Badge>
              </div>
            </div>
          ))}
        </Card>
      </div>
    );
  }

  if (route === 'operating-status') {
    return (
      <div className="space-y-5 max-w-2xl">
        <SectionHeader
          title="Store Operating Status"
          description="Immediately pause incoming orders during rush hours, stocktaking, or weather surges."
        />
        <Card className="space-y-5">
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${storeOnline ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                <Power className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">
                  {storeOnline ? 'Store is Live on Quickery' : 'Store is Temporarily Paused'}
                </div>
                <div className="text-xs text-slate-500">Customers can discover and place express orders.</div>
              </div>
            </div>
            <Toggle checked={storeOnline} onChange={onToggleStoreOnline} />
          </div>
          <Toggle
            checked={busyMode}
            onChange={setBusyMode}
            label="Kitchen / Packing Busy Buffer (+8 min ETA)"
            description="Automatically extends customer-facing delivery ETA during peak demand"
          />
        </Card>
      </div>
    );
  }

  if (route === 'branches') {
    return (
      <div className="space-y-5">
        <SectionHeader
          title="Branch Management"
          description="Monitor all store locations under FreshBasket Groceries."
          action={
            <Button size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />} onClick={() => pushToast({ tone: 'info', title: 'Add branch wizard previewed' })}>
              Add Branch
            </Button>
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DEMO_STORES.slice(0, 4).map((s) => (
            <Card key={s.id} className="space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">{s.name}</h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5" /> {s.address}
                  </p>
                </div>
                <Badge tone={s.status === 'Open' ? 'success' : 'warning'} dot>{s.status}</Badge>
              </div>
              <div className="pt-2 border-t border-slate-100 flex justify-between text-xs text-slate-600 tabular-nums">
                <span>Radius: {s.deliveryRadiusKm} km</span>
                <span>{s.ordersToday} orders today</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 'employees' || route === 'invitations' || route === 'roles') {
    const staff = [
      { id: 'EMP-01', name: 'Riya Kapoor', email: 'riya@freshbasket.io', role: 'Store Manager', branch: 'Indiranagar 100ft', status: 'Active' },
      { id: 'EMP-02', name: 'Manoj Kumar', email: 'manoj@freshbasket.io', role: 'Packer & Dispatch', branch: 'Indiranagar 100ft', status: 'Active' },
      { id: 'EMP-03', name: 'Zoya Khan', email: 'zoya@freshbasket.io', role: 'Inventory Lead', branch: 'Koramangala 4th', status: 'Invited' },
    ];

    return (
      <div className="space-y-5">
        <SectionHeader
          title={
            route === 'invitations'
              ? 'Employee Invitations'
              : route === 'roles'
              ? 'Roles and Store Assignments'
              : 'Employee Management'
          }
          description="Control staff access across branches, packing queues, and financial reports."
          action={
            <>
              <Tabs
                variant="pill"
                activeId={route}
                onChange={onNavigate}
                items={[
                  { id: 'employees', label: 'Staff' },
                  { id: 'invitations', label: 'Invitations' },
                  { id: 'roles', label: 'Roles' },
                ]}
              />
              <Button size="sm" leftIcon={<UserPlus className="w-3.5 h-3.5" />} onClick={() => setInviteOpen(true)}>
                Invite Staff
              </Button>
            </>
          }
        />

        {route === 'roles' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { role: 'Store Manager', desc: 'Full store ops, order cancellations, staff shifts & stock adjustments.', members: 2 },
              { role: 'Packer & Dispatch', desc: 'View incoming orders, packing checklists & rider handover OTPs.', members: 8 },
              { role: 'Inventory Lead', desc: 'Catalogue updates, pricing changes & low stock replenishment.', members: 3 },
            ].map((r) => (
              <Card key={r.role} className="space-y-2">
                <div className="flex items-center justify-between">
                  <Shield className="w-4 h-4 text-accent" />
                  <Badge tone="neutral">{r.members} assigned</Badge>
                </div>
                <h3 className="text-sm font-bold text-slate-900">{r.role}</h3>
                <p className="text-xs text-slate-600">{r.desc}</p>
              </Card>
            ))}
          </div>
        ) : (
          <DataTable
            data={route === 'invitations' ? staff.filter((s) => s.status === 'Invited') : staff}
            keyField="id"
            uiState={uiState}
            searchPlaceholder="Search staff member..."
            searchFilter={(s, q) => s.name.toLowerCase().includes(q) || s.role.toLowerCase().includes(q)}
            columns={[
              {
                key: 'name',
                header: 'Staff Member',
                render: (s) => (
                  <div>
                    <div className="font-semibold text-slate-900">{s.name}</div>
                    <div className="text-xs text-slate-500">{s.email}</div>
                  </div>
                ),
              },
              { key: 'role', header: 'Role', render: (s) => <Badge tone="accent">{s.role}</Badge> },
              { key: 'branch', header: 'Assigned Branch', render: (s) => <span className="text-xs">{s.branch}</span> },
              {
                key: 'status',
                header: 'Status',
                render: (s) => <Badge tone={s.status === 'Active' ? 'success' : 'warning'} dot>{s.status}</Badge>,
              },
            ]}
          />
        )}

        <Modal
          open={inviteOpen}
          onClose={() => setInviteOpen(false)}
          title="Invite Store Employee"
          footer={
            <>
              <Button variant="outline" size="sm" onClick={() => setInviteOpen(false)}>Cancel</Button>
              <Button
                size="sm"
                leftIcon={<MailPlus className="w-3.5 h-3.5" />}
                onClick={() => {
                  setInviteOpen(false);
                  pushToast({ tone: 'success', title: 'Staff invitation sent (Preview)' });
                }}
              >
                Send Invitation
              </Button>
            </>
          }
        >
          <div className="space-y-3">
            <Input label="Staff Name" placeholder="e.g. Arjun Verma" />
            <Input label="Email Address" placeholder="arjun@freshbasket.io" />
            <Select
              label="Role & Branch"
              options={[
                { label: 'Packer & Dispatch — Indiranagar 100ft', value: 'packer' },
                { label: 'Store Manager — Koramangala 4th', value: 'manager' },
              ]}
            />
          </div>
        </Modal>
      </div>
    );
  }

  if (route === 'earnings' || route === 'reports') {
    const isReports = route === 'reports';
    const chartData = [
      { label: 'Mon', value: 4800 },
      { label: 'Tue', value: 5200 },
      { label: 'Wed', value: 4950 },
      { label: 'Thu', value: 5800 },
      { label: 'Fri', value: 6420 },
      { label: 'Sat', value: 7100 },
      { label: 'Sun', value: 6850 },
    ];
    return (
      <div className="space-y-5">
        <SectionHeader
          title={isReports ? 'Store Operational Reports' : 'Earnings & Payouts'}
          description={
            isReports
              ? 'Download GST summaries, SKU velocity reports, and order SLA breakdowns.'
              : 'Net store revenue after platform commission and settlement payout schedule.'
          }
          action={
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Download className="w-3.5 h-3.5" />}
              onClick={() => pushToast({ tone: 'success', title: 'Settlement report downloaded (Preview)' })}
            >
              Export CSV
            </Button>
          }
        />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard title="Weekly Net Payout" value="$36,185" delta="+11.4%" deltaType="positive" icon={<DollarSign className="w-4 h-4" />} />
          <StatCard title="Platform Commission (12%)" value="$4,935" subtitle="Enterprise tier" />
          <StatCard title="Next Payout" value="Tomorrow 06:00" subtitle="HDFC •••• 8841" />
        </div>
        <Card>
          <h3 className="text-sm font-bold text-slate-900 mb-2">7-Day Net Revenue Trend</h3>
          <MiniAreaChart data={chartData} height={190} />
        </Card>
      </div>
    );
  }

  if (route === 'notifications') {
    return (
      <div className="space-y-5">
        <SectionHeader title="Store Notifications" description="Order alerts, low stock warnings, and settlement updates." />
        <div className="space-y-2.5">
          {[
            { title: 'New Order #ORD-98412 received ($16.40)', time: '1 min ago', tone: 'warning' as const },
            { title: 'Mahabaleshwar Strawberries reached 0 stock', time: '18 mins ago', tone: 'error' as const },
            { title: 'Daily settlement $5,840 deposited', time: 'Today 06:02', tone: 'success' as const },
          ].map((n, i) => (
            <Card key={i} padding="sm" className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-4 h-4 text-accent" />
                <div>
                  <div className="text-sm font-semibold text-slate-900">{n.title}</div>
                  <div className="text-xs text-slate-500">{n.time}</div>
                </div>
              </div>
              <Badge tone={n.tone}>{n.tone}</Badge>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Store Settings
  return (
    <div className="space-y-5 max-w-3xl">
      <SectionHeader
        title="Store Settings"
        description="Configure order acceptance automation, prep SLA defaults, and thermal receipt printing."
      />
      <Card className="space-y-4">
        <Toggle
          checked={expressMode}
          onChange={setExpressMode}
          label="15-Minute Express Badge"
          description="Display express delivery promise when prep queue is below 8 active orders"
        />
        <Toggle
          checked={autoAccept}
          onChange={setAutoAccept}
          label="Auto-Accept Paid Orders"
          description="Automatically move paid orders straight to Preparing stage"
        />
        <div className="pt-3 border-t border-slate-100 flex justify-end">
          <Button size="sm" onClick={() => pushToast({ tone: 'success', title: 'Store settings saved (Preview)' })}>
            Save Settings
          </Button>
        </div>
      </Card>
    </div>
  );
};
