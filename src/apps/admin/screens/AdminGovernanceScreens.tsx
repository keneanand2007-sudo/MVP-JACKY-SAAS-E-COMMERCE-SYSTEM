import React, { useState } from 'react';
import {
  Bell,
  Check,
  KeyRound,
  Lock,
  Plus,
  Shield,
  Sliders,
  UserPlus,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  Column,
  DataTable,
  Input,
  Modal,
  SectionHeader,
  Select,
  Toggle,
  useToast,
} from '../../../design-system/components';
import { AuditLogRecord, DEMO_AUDIT_LOGS } from '../../../data/demoData';

export type AdminGovRoute =
  | 'admin-users'
  | 'roles'
  | 'security'
  | 'audit-logs'
  | 'notifications'
  | 'commissions'
  | 'plans'
  | 'settings'
  | 'profile';

export const AdminGovernanceScreens: React.FC<{
  route: AdminGovRoute;
  uiState: 'ready' | 'loading' | 'empty' | 'error';
}> = ({ route, uiState }) => {
  const { pushToast } = useToast();
  const [inviteOpen, setInviteOpen] = useState(false);
  const [mfaEnforced, setMfaEnforced] = useState(true);
  const [autoPayouts, setAutoPayouts] = useState(true);
  const [surgeEnabled, setSurgeEnabled] = useState(false);

  const [roleMatrix, setRoleMatrix] = useState<Record<string, boolean>>({
    'Compliance Ops:approve_merchants': true,
    'Compliance Ops:edit_commissions': false,
    'Compliance Ops:manage_admins': false,
    'Finance Controller:approve_merchants': false,
    'Finance Controller:edit_commissions': true,
    'Finance Controller:manage_admins': false,
    'Support Lead:approve_merchants': false,
    'Support Lead:edit_commissions': false,
    'Support Lead:manage_admins': false,
  });

  if (route === 'admin-users') {
    const admins = [
      { id: 'ADM-001', name: 'Siddharth Rao', email: 'siddharth.rao@jackysaas.io', role: 'Super Admin', mfa: 'Hardware Key', status: 'Active' },
      { id: 'ADM-004', name: 'Meera Iyer', email: 'meera.iyer@jackysaas.io', role: 'Compliance Ops', mfa: 'TOTP App', status: 'Active' },
      { id: 'ADM-009', name: 'Raghav Joshi', email: 'raghav.j@jackysaas.io', role: 'Finance Controller', mfa: 'TOTP App', status: 'Active' },
      { id: 'ADM-014', name: 'Kavya Sharma', email: 'kavya.s@jackysaas.io', role: 'Support Lead', mfa: 'Pending', status: 'Invited' },
    ];
    return (
      <div className="space-y-5">
        <SectionHeader
          title="Admin User Management"
          description="Manage internal platform operators, MFA enforcement, and access lifecycles."
          action={
            <Button size="sm" leftIcon={<UserPlus className="w-3.5 h-3.5" />} onClick={() => setInviteOpen(true)}>
              Invite Admin User
            </Button>
          }
        />
        <DataTable
          data={admins}
          keyField="id"
          uiState={uiState}
          searchPlaceholder="Search admin name or role..."
          searchFilter={(a, q) => a.name.toLowerCase().includes(q) || a.role.toLowerCase().includes(q)}
          columns={[
            {
              key: 'name',
              header: 'Administrator',
              render: (a) => (
                <div>
                  <div className="font-semibold text-slate-900">{a.name}</div>
                  <div className="text-xs text-slate-500">{a.email}</div>
                </div>
              ),
            },
            { key: 'role', header: 'Assigned Role', render: (a) => <Badge tone="accent">{a.role}</Badge> },
            { key: 'mfa', header: 'MFA Method', render: (a) => <span className="text-xs font-mono">{a.mfa}</span> },
            {
              key: 'status',
              header: 'Status',
              render: (a) => <Badge tone={a.status === 'Active' ? 'success' : 'warning'} dot>{a.status}</Badge>,
            },
          ]}
        />
        <Modal
          open={inviteOpen}
          onClose={() => setInviteOpen(false)}
          title="Invite Platform Administrator"
          description="New administrators must enroll TOTP or WebAuthn MFA before accessing production controls."
          footer={
            <>
              <Button variant="outline" size="sm" onClick={() => setInviteOpen(false)}>Cancel</Button>
              <Button
                size="sm"
                onClick={() => {
                  setInviteOpen(false);
                  pushToast({ tone: 'success', title: 'Invitation previewed', description: 'MFA onboarding link generated.' });
                }}
              >
                Send Invite
              </Button>
            </>
          }
        >
          <div className="space-y-3">
            <Input label="Full Name" placeholder="e.g. Devika Nair" />
            <Input label="Work Email" placeholder="devika@jackysaas.io" />
            <Select
              label="Role Assignment"
              options={[
                { label: 'Compliance Ops', value: 'compliance' },
                { label: 'Finance Controller', value: 'finance' },
                { label: 'Support Lead', value: 'support' },
              ]}
            />
          </div>
        </Modal>
      </div>
    );
  }

  if (route === 'roles') {
    const roles = ['Compliance Ops', 'Finance Controller', 'Support Lead'];
    const perms = [
      { key: 'approve_merchants', label: 'Approve / Reject Merchants' },
      { key: 'edit_commissions', label: 'Modify Commission Tiers' },
      { key: 'manage_admins', label: 'Manage Admin Users & RBAC' },
    ];
    return (
      <div className="space-y-5">
        <SectionHeader
          title="Roles and Permissions"
          description="Granular RBAC matrix governing platform control center capabilities."
          action={
            <Button size="sm" onClick={() => pushToast({ tone: 'success', title: 'RBAC policy saved (UI Preview)' })}>
              Save Permission Matrix
            </Button>
          }
        />
        <Card padding="none" className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="px-5 py-3">Capability</th>
                  {roles.map((r) => (
                    <th key={r} className="px-5 py-3 text-center">{r}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {perms.map((p) => (
                  <tr key={p.key}>
                    <td className="px-5 py-3.5 font-medium text-slate-900">{p.label}</td>
                    {roles.map((r) => {
                      const mapKey = `${r}:${p.key}`;
                      return (
                        <td key={r} className="px-5 py-3.5 text-center">
                          <input
                            type="checkbox"
                            checked={Boolean(roleMatrix[mapKey])}
                            onChange={(e) => setRoleMatrix((prev) => ({ ...prev, [mapKey]: e.target.checked }))}
                            className="w-4 h-4 accent-indigo-600 cursor-pointer"
                          />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    );
  }

  if (route === 'security') {
    return (
      <div className="space-y-5">
        <SectionHeader
          title="Security Activity"
          description="Active admin sessions, MFA challenge history, and automated threat blocks."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-2">
              <Shield className="w-4 h-4 text-emerald-600" /> Hardware MFA Policy
            </div>
            <p className="text-xs text-slate-500 mb-3">100% of active Super Admins verified with WebAuthn or TOTP.</p>
            <Toggle checked={mfaEnforced} onChange={setMfaEnforced} label="Enforce Mandatory MFA" />
          </Card>
          <Card>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-2">
              <Lock className="w-4 h-4 text-accent" /> Active Admin Sessions
            </div>
            <div className="text-2xl font-bold text-slate-900 tabular-nums">6</div>
            <p className="text-xs text-slate-500 mt-1">All sessions pinned to verified corporate IP ranges.</p>
          </Card>
          <Card>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-2">
              <KeyRound className="w-4 h-4 text-amber-600" /> Blocked Auth Attempts (24h)
            </div>
            <div className="text-2xl font-bold text-slate-900 tabular-nums">4</div>
            <p className="text-xs text-slate-500 mt-1">Automatically throttled at edge rate-limiter.</p>
          </Card>
        </div>
      </div>
    );
  }

  if (route === 'audit-logs') {
    const cols: Column<AuditLogRecord>[] = [
      { key: 'time', header: 'Timestamp', render: (l) => <span className="font-mono text-xs">{l.timestamp}</span> },
      {
        key: 'actor',
        header: 'Actor',
        render: (l) => (
          <div>
            <div className="font-semibold text-slate-900 text-xs">{l.actor}</div>
            <div className="text-[11px] text-slate-500">{l.role}</div>
          </div>
        ),
      },
      { key: 'action', header: 'Event', render: (l) => <span className="text-xs text-slate-800">{l.action}</span> },
      { key: 'target', header: 'Target', render: (l) => <span className="font-mono text-xs">{l.target}</span> },
      {
        key: 'severity',
        header: 'Severity',
        render: (l) => (
          <Badge tone={l.severity === 'critical' ? 'error' : l.severity === 'warning' ? 'warning' : 'info'}>
            {l.severity}
          </Badge>
        ),
      },
    ];
    return (
      <div className="space-y-5">
        <SectionHeader
          title="Audit Logs"
          description="Immutable ledger of administrative mutations, permission updates, and financial exports."
        />
        <DataTable
          data={DEMO_AUDIT_LOGS}
          columns={cols}
          keyField="id"
          uiState={uiState}
          searchPlaceholder="Filter by actor, event or target ID..."
          searchFilter={(l, q) =>
            l.actor.toLowerCase().includes(q) || l.action.toLowerCase().includes(q) || l.target.toLowerCase().includes(q)
          }
        />
      </div>
    );
  }

  if (route === 'notifications') {
    const items = [
      { id: 1, title: 'New Merchant KYC Submitted: GreenLeaf Organics', time: '12 mins ago', type: 'warning' as const },
      { id: 2, title: 'Daily Settlement Batch #STL-882 Completed ($142,800)', time: '1 hour ago', type: 'success' as const },
      { id: 3, title: 'High Order Volume Alert in Indiranagar Zone', time: '3 hours ago', type: 'info' as const },
    ];
    return (
      <div className="space-y-5">
        <SectionHeader
          title="Platform Notifications"
          description="Operational alerts, compliance deadlines, and system health advisories."
          action={
            <Button variant="outline" size="sm" onClick={() => pushToast({ tone: 'success', title: 'All notifications marked read' })}>
              Mark All Read
            </Button>
          }
        />
        <div className="space-y-2.5">
          {items.map((n) => (
            <Card key={n.id} padding="sm" className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent-soft text-accent flex items-center justify-center shrink-0">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{n.title}</div>
                  <div className="text-xs text-slate-500">{n.time}</div>
                </div>
              </div>
              <Badge tone={n.type}>{n.type}</Badge>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 'commissions') {
    const tiers = [
      { category: 'Grocery & Daily Essentials', baseRate: '12.0%', enterpriseRate: '9.5%', settlement: 'T+1 Daily' },
      { category: 'Cafe & Bakery', baseRate: '15.0%', enterpriseRate: '12.5%', settlement: 'T+1 Daily' },
      { category: 'Pharmacy & Wellness', baseRate: '10.0%', enterpriseRate: '8.0%', settlement: 'T+2' },
      { category: 'Cloud Kitchens', baseRate: '18.0%', enterpriseRate: '15.0%', settlement: 'Weekly' },
    ];
    return (
      <div className="space-y-5">
        <SectionHeader
          title="Commission Management"
          description="Configure category take rates, merchant overrides, and settlement schedules."
          action={
            <Button size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />} onClick={() => pushToast({ tone: 'info', title: 'Commission rule editor previewed' })}>
              Add Override Rule
            </Button>
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tiers.map((t) => (
            <Card key={t.category} className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">{t.category}</h3>
                <p className="text-xs text-slate-500 mt-0.5">Settlement cycle: {t.settlement}</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold font-mono text-accent">{t.baseRate}</div>
                <div className="text-[11px] text-slate-500">Enterprise: {t.enterpriseRate}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 'plans') {
    const plans = [
      { name: 'Starter', price: '$49/mo', stores: 'Up to 2 stores', fee: '18% flat commission', merchants: 54 },
      { name: 'Growth', price: '$149/mo', stores: 'Up to 10 stores', fee: '14% + analytics', merchants: 68, popular: true },
      { name: 'Enterprise', price: '$499/mo', stores: 'Unlimited branches', fee: 'Custom take rate + API', merchants: 26 },
    ];
    return (
      <div className="space-y-5">
        <SectionHeader
          title="Subscription / Plan Management"
          description="SaaS billing tiers available to merchants on the JACKY-SAAS platform."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {plans.map((p) => (
            <Card key={p.name} className={p.popular ? 'border-accent ring-1 ring-indigo-200' : ''}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-base font-bold text-slate-900">{p.name}</h3>
                {p.popular && <Badge tone="accent">Most Adopted</Badge>}
              </div>
              <div className="text-2xl font-extrabold text-slate-900 tabular-nums">{p.price}</div>
              <ul className="mt-4 space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-600" /> {p.stores}</li>
                <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-600" /> {p.fee}</li>
              </ul>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500">{p.merchants} active merchants</span>
                <Button size="xs" variant="outline" onClick={() => pushToast({ tone: 'info', title: `Editing ${p.name} tier` })}>
                  Edit Tier
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 'settings') {
    return (
      <div className="space-y-5 max-w-3xl">
        <SectionHeader
          title="Platform Settings"
          description="Global marketplace defaults, dispatch parameters, and payout automation."
        />
        <Card className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Platform Brand Name" defaultValue="Quickery Hyperlocal" />
            <Input label="Default Delivery Radius (km)" defaultValue="5.0" />
            <Input label="Support Escalation Email" defaultValue="ops-support@jackysaas.io" />
            <Select
              label="Primary Settlement Currency"
              options={[
                { label: 'USD ($)', value: 'USD' },
                { label: 'INR (₹)', value: 'INR' },
              ]}
            />
          </div>
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <Toggle checked={autoPayouts} onChange={setAutoPayouts} label="Automated Daily Merchant Payouts" description="Disburse settled funds at 06:00 local time" />
            <Toggle checked={surgeEnabled} onChange={setSurgeEnabled} label="Dynamic Peak-Hour Surge Pricing" description="Automatically adjust rider incentives during rain or peak demand" />
          </div>
          <div className="flex justify-end">
            <Button size="sm" leftIcon={<Sliders className="w-3.5 h-3.5" />} onClick={() => pushToast({ tone: 'success', title: 'Platform configuration saved (Preview)' })}>
              Save Platform Settings
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  // Profile & Account Settings
  return (
    <div className="space-y-5 max-w-3xl">
      <SectionHeader
        title="Profile & Account Settings"
        description="Personal administrator credentials, MFA devices, and notification preferences."
      />
      <Card className="space-y-4">
        <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
          <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white font-bold text-lg flex items-center justify-center">
            SR
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Siddharth Rao</h3>
            <p className="text-xs text-slate-500">Super Admin · siddharth.rao@jackysaas.io</p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input label="Display Name" defaultValue="Siddharth Rao" />
          <Input label="Phone Number" defaultValue="+91 98450 90011" />
        </div>
        <div className="flex justify-end">
          <Button size="sm" onClick={() => pushToast({ tone: 'success', title: 'Admin profile updated (Preview)' })}>
            Update Profile
          </Button>
        </div>
      </Card>
    </div>
  );
};
