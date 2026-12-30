import React, { useState } from 'react';
import {
  Check,
  Eye,
  FileCheck2,
  MapPin,
  Phone,
  ShieldAlert,
  Star,
  Store,
  X,
} from 'lucide-react';
import {
  Badge,
  Breadcrumbs,
  Button,
  Card,
  Column,
  ConfirmDialog,
  DataTable,
  Drawer,
  Input,
  SectionHeader,
  useToast,
} from '../../../design-system/components';
import {
  CustomerRecord,
  DEMO_CUSTOMERS,
  DEMO_MERCHANTS,
  DEMO_RIDERS,
  DEMO_STORES,
  MerchantRecord,
  RiderRecord,
  StoreRecord,
} from '../../../data/demoData';

export type AdminDirectoryRoute =
  | 'merchants'
  | 'merchant-requests'
  | 'merchant-detail'
  | 'stores'
  | 'store-detail'
  | 'customers'
  | 'riders';

export const AdminDirectoryScreens: React.FC<{
  route: AdminDirectoryRoute;
  uiState: 'ready' | 'loading' | 'empty' | 'error';
  onNavigate: (r: string) => void;
}> = ({ route, uiState, onNavigate }) => {
  const { pushToast } = useToast();
  const [merchants, setMerchants] = useState<MerchantRecord[]>(DEMO_MERCHANTS);
  const [selectedMerchant, setSelectedMerchant] = useState<MerchantRecord>(DEMO_MERCHANTS[0]);
  const [drawerMerchant, setDrawerMerchant] = useState<MerchantRecord | null>(null);

  const [stores] = useState<StoreRecord[]>(DEMO_STORES);
  const [selectedStore, setSelectedStore] = useState<StoreRecord>(DEMO_STORES[0]);
  const [drawerStore, setDrawerStore] = useState<StoreRecord | null>(null);

  const [drawerCustomer, setDrawerCustomer] = useState<CustomerRecord | null>(null);
  const [drawerRider, setDrawerRider] = useState<RiderRecord | null>(null);

  const [decisionModal, setDecisionModal] = useState<{
    merchant: MerchantRecord;
    action: 'approve' | 'reject';
  } | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const handleMerchantDecision = () => {
    if (!decisionModal) return;
    const { merchant, action } = decisionModal;
    setMerchants((prev) =>
      prev.map((m) =>
        m.id === merchant.id ? { ...m, status: action === 'approve' ? 'Active' : 'Rejected' } : m
      )
    );
    pushToast({
      tone: action === 'approve' ? 'success' : 'warning',
      title:
        action === 'approve'
          ? `${merchant.name} approved`
          : `${merchant.name} application rejected`,
      description:
        action === 'approve'
          ? 'Merchant onboarding status updated in UI preview.'
          : rejectReason || 'Compliance rejection notice queued.',
    });
    setRejectReason('');
  };

  const statusTone = (status: string) => {
    if (['Active', 'Open', 'Verified', 'Online'].includes(status)) return 'success';
    if (['Pending', 'Paused', 'KYC Pending', 'Review'].includes(status)) return 'warning';
    if (['Suspended', 'Rejected', 'Flagged', 'Blocked'].includes(status)) return 'error';
    if (status === 'On Delivery') return 'info';
    return 'neutral';
  };

  if (route === 'merchant-detail') {
    const m = selectedMerchant;
    return (
      <div className="space-y-5">
        <Breadcrumbs
          items={[
            { label: 'Merchants', onClick: () => onNavigate('merchants') },
            { label: m.name },
          ]}
        />
        <SectionHeader
          title={m.name}
          description={`${m.id} · ${m.category} · ${m.city}`}
          badge={<Badge tone={statusTone(m.status)} dot>{m.status}</Badge>}
          action={
            <>
              <Button variant="outline" size="sm" onClick={() => onNavigate('merchants')}>
                Back to Directory
              </Button>
              {m.status === 'Pending' && (
                <>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => setDecisionModal({ merchant: m, action: 'reject' })}
                  >
                    Reject
                  </Button>
                  <Button
                    variant="success"
                    size="sm"
                    onClick={() => setDecisionModal({ merchant: m, action: 'approve' })}
                  >
                    Approve Merchant
                  </Button>
                </>
              )}
            </>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <Card className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Business & KYC Profile</h3>
            <dl className="space-y-2.5 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <dt className="text-slate-500">Primary Owner</dt>
                <dd className="font-semibold text-slate-900">{m.owner}</dd>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <dt className="text-slate-500">Contact Email</dt>
                <dd className="font-medium text-slate-800">{m.email}</dd>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <dt className="text-slate-500">Subscription Plan</dt>
                <dd><Badge tone="accent">{m.plan}</Badge></dd>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <dt className="text-slate-500">Commission Rate</dt>
                <dd className="font-mono font-semibold text-slate-900">{m.commissionRate}%</dd>
              </div>
              <div className="flex justify-between py-1">
                <dt className="text-slate-500">Tax / KYC Doc</dt>
                <dd className="font-mono text-slate-700">{m.kycDoc}</dd>
              </div>
            </dl>
          </Card>

          <Card className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">Associated Storefront Locations</h3>
              <Badge tone="neutral">{m.storesCount} branches</Badge>
            </div>
            <div className="divide-y divide-slate-100">
              {stores
                .filter((s) => s.merchantName === m.name)
                .map((s) => (
                  <div key={s.id} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{s.name}</div>
                      <div className="text-xs text-slate-500">{s.address}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge tone={statusTone(s.status)} dot>{s.status}</Badge>
                      <Button
                        size="xs"
                        variant="outline"
                        onClick={() => {
                          setSelectedStore(s);
                          onNavigate('store-detail');
                        }}
                      >
                        Inspect Store
                      </Button>
                    </div>
                  </div>
                ))}
              {stores.filter((s) => s.merchantName === m.name).length === 0 && (
                <p className="text-xs text-slate-500 py-4">No live branches activated yet for this merchant.</p>
              )}
            </div>
          </Card>
        </div>

        <ConfirmDialog
          open={Boolean(decisionModal)}
          onClose={() => setDecisionModal(null)}
          onConfirm={handleMerchantDecision}
          title={decisionModal?.action === 'approve' ? 'Approve Merchant Onboarding' : 'Reject Merchant Application'}
          message={
            decisionModal?.action === 'approve'
              ? `Grant ${decisionModal.merchant.name} access to configure stores and publish products?`
              : `Provide a reason for rejecting ${decisionModal?.merchant.name}.`
          }
          confirmLabel={decisionModal?.action === 'approve' ? 'Approve Merchant' : 'Confirm Rejection'}
          tone={decisionModal?.action === 'approve' ? 'success' : 'danger'}
        >
          {decisionModal?.action === 'reject' && (
            <Input
              label="Rejection Reason"
              placeholder="e.g. Expired FSSAI license document"
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
            />
          )}
        </ConfirmDialog>
      </div>
    );
  }

  if (route === 'store-detail') {
    const s = selectedStore;
    return (
      <div className="space-y-5">
        <Breadcrumbs
          items={[
            { label: 'Store Management', onClick: () => onNavigate('stores') },
            { label: s.name },
          ]}
        />
        <SectionHeader
          title={s.name}
          description={`${s.id} · Owned by ${s.merchantName}`}
          badge={<Badge tone={statusTone(s.status)} dot>{s.status}</Badge>}
          action={
            <Button variant="outline" size="sm" onClick={() => onNavigate('stores')}>
              Back to Stores
            </Button>
          }
        />
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <Card padding="sm">
            <div className="text-xs text-slate-500">Orders Today</div>
            <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">{s.ordersToday}</div>
          </Card>
          <Card padding="sm">
            <div className="text-xs text-slate-500">Revenue Today</div>
            <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">${s.revenueToday.toLocaleString()}</div>
          </Card>
          <Card padding="sm">
            <div className="text-xs text-slate-500">Median Prep Time</div>
            <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">{s.prepTimeMins} min</div>
          </Card>
          <Card padding="sm">
            <div className="text-xs text-slate-500">Delivery Radius</div>
            <div className="text-2xl font-bold text-slate-900 mt-1 tabular-nums">{s.deliveryRadiusKm} km</div>
          </Card>
        </div>
        <Card>
          <h3 className="text-sm font-bold text-slate-900 mb-3">Location & Fulfillment Configuration</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-slate-500 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Street Address</div>
              <div className="font-semibold text-slate-900">{s.address}, {s.city}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-slate-500 flex items-center gap-1.5"><Star className="w-3.5 h-3.5" /> Customer Rating</div>
              <div className="font-semibold text-slate-900">{s.rating > 0 ? `${s.rating} / 5.0` : 'Unrated (New Store)'}</div>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  if (route === 'merchants' || route === 'merchant-requests') {
    const isRequests = route === 'merchant-requests';
    const data = isRequests ? merchants.filter((m) => m.status === 'Pending') : merchants;

    const columns: Column<MerchantRecord>[] = [
      {
        key: 'name',
        header: 'Merchant',
        sortable: true,
        sortValue: (r) => r.name,
        render: (r) => (
          <div>
            <div className="font-semibold text-slate-900">{r.name}</div>
            <div className="text-xs text-slate-500">
              {r.owner} · <span className="font-mono">{r.id}</span>
            </div>
          </div>
        ),
      },
      {
        key: 'category',
        header: 'Category & City',
        render: (r) => (
          <div>
            <div className="text-xs font-medium text-slate-800">{r.category}</div>
            <div className="text-[11px] text-slate-500">{r.city}</div>
          </div>
        ),
      },
      {
        key: 'plan',
        header: 'Plan',
        render: (r) => <Badge tone="accent">{r.plan}</Badge>,
      },
      {
        key: 'gmv',
        header: 'Monthly GMV',
        sortable: true,
        align: 'right',
        sortValue: (r) => r.monthlyGmv,
        render: (r) => <span className="font-mono font-medium tabular-nums">${r.monthlyGmv.toLocaleString()}</span>,
      },
      {
        key: 'status',
        header: 'Status',
        render: (r) => <Badge tone={statusTone(r.status)} dot>{r.status}</Badge>,
      },
      {
        key: 'actions',
        header: 'Actions',
        align: 'right',
        render: (r) => (
          <div className="inline-flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
            <Button
              size="xs"
              variant="ghost"
              leftIcon={<Eye className="w-3.5 h-3.5" />}
              onClick={() => {
                setSelectedMerchant(r);
                onNavigate('merchant-detail');
              }}
            >
              Details
            </Button>
            {r.status === 'Pending' && (
              <>
                <Button
                  size="xs"
                  variant="success"
                  leftIcon={<Check className="w-3 h-3" />}
                  onClick={() => setDecisionModal({ merchant: r, action: 'approve' })}
                >
                  Approve
                </Button>
                <Button
                  size="xs"
                  variant="outline"
                  leftIcon={<X className="w-3 h-3" />}
                  onClick={() => setDecisionModal({ merchant: r, action: 'reject' })}
                >
                  Reject
                </Button>
              </>
            )}
          </div>
        ),
      },
    ];

    return (
      <div className="space-y-5">
        <SectionHeader
          title={isRequests ? 'Merchant Registration Requests' : 'Merchant Management'}
          description={
            isRequests
              ? 'Verify KYC credentials, FSSAI/tax licenses, and approve new merchant onboarding.'
              : 'Manage onboarded business entities, commission tiers, and store networks.'
          }
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate(isRequests ? 'merchants' : 'merchant-requests')}
            >
              {isRequests ? 'All Merchants' : `Pending Requests (${merchants.filter((m) => m.status === 'Pending').length})`}
            </Button>
          }
        />

        <DataTable
          data={data}
          columns={columns}
          keyField="id"
          uiState={uiState}
          searchPlaceholder="Search merchant, owner, city or ID..."
          searchFilter={(r, q) =>
            r.name.toLowerCase().includes(q) ||
            r.owner.toLowerCase().includes(q) ||
            r.id.toLowerCase().includes(q) ||
            r.city.toLowerCase().includes(q)
          }
          filterOptions={
            isRequests
              ? undefined
              : [
                  { label: 'All', value: 'all' },
                  { label: 'Active', value: 'Active' },
                  { label: 'Pending', value: 'Pending' },
                  { label: 'Suspended', value: 'Suspended' },
                ]
          }
          filterMatch={(r, f) => r.status === f}
          onRowClick={(r) => setDrawerMerchant(r)}
        />

        <Drawer
          open={Boolean(drawerMerchant)}
          onClose={() => setDrawerMerchant(null)}
          title={drawerMerchant?.name || ''}
          subtitle={`${drawerMerchant?.id} · Joined ${drawerMerchant?.joinedAt}`}
          headerBadge={drawerMerchant && <Badge tone={statusTone(drawerMerchant.status)} dot>{drawerMerchant.status}</Badge>}
          footer={
            drawerMerchant && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSelectedMerchant(drawerMerchant);
                    setDrawerMerchant(null);
                    onNavigate('merchant-detail');
                  }}
                >
                  Open Full Profile
                </Button>
                {drawerMerchant.status === 'Pending' && (
                  <Button
                    variant="success"
                    size="sm"
                    onClick={() => {
                      setDecisionModal({ merchant: drawerMerchant, action: 'approve' });
                      setDrawerMerchant(null);
                    }}
                  >
                    Approve Merchant
                  </Button>
                )}
              </>
            )
          }
        >
          {drawerMerchant && (
            <div className="space-y-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-semibold text-slate-900 flex items-center gap-1.5">
                  <FileCheck2 className="w-4 h-4 text-accent" /> KYC Verification Record
                </div>
                <p className="font-mono text-slate-700">{drawerMerchant.kycDoc}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl border border-slate-200">
                  <div className="text-slate-500">Monthly GMV</div>
                  <div className="text-lg font-bold text-slate-900 mt-0.5 tabular-nums">
                    ${drawerMerchant.monthlyGmv.toLocaleString()}
                  </div>
                </div>
                <div className="p-3 rounded-xl border border-slate-200">
                  <div className="text-slate-500">Commission</div>
                  <div className="text-lg font-bold text-slate-900 mt-0.5 tabular-nums">
                    {drawerMerchant.commissionRate}%
                  </div>
                </div>
              </div>
            </div>
          )}
        </Drawer>

        <ConfirmDialog
          open={Boolean(decisionModal)}
          onClose={() => setDecisionModal(null)}
          onConfirm={handleMerchantDecision}
          title={decisionModal?.action === 'approve' ? 'Approve Merchant' : 'Reject Application'}
          message={
            decisionModal?.action === 'approve'
              ? `Approve ${decisionModal.merchant.name} and activate storefront onboarding?`
              : `Reject ${decisionModal?.merchant.name}? They will receive a compliance update email.`
          }
          confirmLabel={decisionModal?.action === 'approve' ? 'Approve' : 'Reject'}
          tone={decisionModal?.action === 'approve' ? 'success' : 'danger'}
        >
          {decisionModal?.action === 'reject' && (
            <Input
              label="Reason for rejection"
              placeholder="e.g. Document mismatch"
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
            />
          )}
        </ConfirmDialog>
      </div>
    );
  }

  if (route === 'stores') {
    const columns: Column<StoreRecord>[] = [
      {
        key: 'name',
        header: 'Store',
        sortable: true,
        sortValue: (s) => s.name,
        render: (s) => (
          <div>
            <div className="font-semibold text-slate-900">{s.name}</div>
            <div className="text-xs text-slate-500">{s.merchantName} · {s.city}</div>
          </div>
        ),
      },
      {
        key: 'orders',
        header: 'Orders Today',
        sortable: true,
        align: 'right',
        sortValue: (s) => s.ordersToday,
        render: (s) => <span className="font-mono tabular-nums">{s.ordersToday}</span>,
      },
      {
        key: 'prep',
        header: 'Prep SLA',
        align: 'right',
        render: (s) => <span className="text-xs text-slate-700 tabular-nums">{s.prepTimeMins} mins</span>,
      },
      {
        key: 'status',
        header: 'Status',
        render: (s) => <Badge tone={statusTone(s.status)} dot>{s.status}</Badge>,
      },
      {
        key: 'actions',
        header: 'Actions',
        align: 'right',
        render: (s) => (
          <Button
            size="xs"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedStore(s);
              onNavigate('store-detail');
            }}
          >
            Full Details
          </Button>
        ),
      },
    ];

    return (
      <div className="space-y-5">
        <SectionHeader
          title="Store Management"
          description="Monitor live dark stores, operating statuses, delivery radii, and fulfillment SLAs."
        />
        <DataTable
          data={stores}
          columns={columns}
          keyField="id"
          uiState={uiState}
          searchPlaceholder="Search stores by name, merchant, or city..."
          searchFilter={(s, q) =>
            s.name.toLowerCase().includes(q) ||
            s.merchantName.toLowerCase().includes(q) ||
            s.city.toLowerCase().includes(q)
          }
          filterOptions={[
            { label: 'All', value: 'all' },
            { label: 'Open', value: 'Open' },
            { label: 'Paused', value: 'Paused' },
            { label: 'Review', value: 'Review' },
          ]}
          filterMatch={(s, f) => s.status === f}
          onRowClick={(s) => setDrawerStore(s)}
        />
        <Drawer
          open={Boolean(drawerStore)}
          onClose={() => setDrawerStore(null)}
          title={drawerStore?.name || ''}
          subtitle={drawerStore?.address}
          headerBadge={drawerStore && <Badge tone={statusTone(drawerStore.status)} dot>{drawerStore.status}</Badge>}
          footer={
            drawerStore && (
              <Button
                size="sm"
                onClick={() => {
                  setSelectedStore(drawerStore);
                  setDrawerStore(null);
                  onNavigate('store-detail');
                }}
              >
                Open Store Page
              </Button>
            )
          }
        >
          {drawerStore && (
            <div className="space-y-3 text-xs">
              <div className="flex items-center gap-2 text-slate-600">
                <Store className="w-4 h-4 text-accent" />
                <span>Merchant: <strong>{drawerStore.merchantName}</strong></span>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <Card padding="sm">
                  <div className="text-slate-500">Today Revenue</div>
                  <div className="text-lg font-bold text-slate-900 tabular-nums">${drawerStore.revenueToday.toLocaleString()}</div>
                </Card>
                <Card padding="sm">
                  <div className="text-slate-500">Radius</div>
                  <div className="text-lg font-bold text-slate-900 tabular-nums">{drawerStore.deliveryRadiusKm} km</div>
                </Card>
              </div>
            </div>
          )}
        </Drawer>
      </div>
    );
  }

  if (route === 'customers') {
    const columns: Column<CustomerRecord>[] = [
      {
        key: 'name',
        header: 'Customer',
        sortable: true,
        sortValue: (c) => c.name,
        render: (c) => (
          <div>
            <div className="font-semibold text-slate-900">{c.name}</div>
            <div className="text-xs text-slate-500">{c.email}</div>
          </div>
        ),
      },
      { key: 'city', header: 'Zone', render: (c) => <span className="text-xs">{c.city}</span> },
      {
        key: 'orders',
        header: 'Orders',
        sortable: true,
        align: 'right',
        sortValue: (c) => c.ordersCount,
        render: (c) => <span className="font-mono tabular-nums">{c.ordersCount}</span>,
      },
      {
        key: 'ltv',
        header: 'LTV',
        sortable: true,
        align: 'right',
        sortValue: (c) => c.ltv,
        render: (c) => <span className="font-mono font-semibold tabular-nums">${c.ltv.toLocaleString()}</span>,
      },
      {
        key: 'status',
        header: 'Status',
        render: (c) => <Badge tone={statusTone(c.status)} dot>{c.status}</Badge>,
      },
    ];

    return (
      <div className="space-y-5">
        <SectionHeader
          title="Customer Management"
          description="Consumer accounts, order lifetime value, trust flags, and support escalation."
        />
        <DataTable
          data={DEMO_CUSTOMERS}
          columns={columns}
          keyField="id"
          uiState={uiState}
          searchPlaceholder="Search customer name, phone or zone..."
          searchFilter={(c, q) =>
            c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q) || c.phone.includes(q)
          }
          filterOptions={[
            { label: 'All', value: 'all' },
            { label: 'Verified', value: 'Verified' },
            { label: 'Flagged', value: 'Flagged' },
          ]}
          filterMatch={(c, f) => c.status === f}
          onRowClick={(c) => setDrawerCustomer(c)}
        />
        <Drawer
          open={Boolean(drawerCustomer)}
          onClose={() => setDrawerCustomer(null)}
          title={drawerCustomer?.name || ''}
          subtitle={`${drawerCustomer?.id} · Last order ${drawerCustomer?.lastOrder}`}
          headerBadge={drawerCustomer && <Badge tone={statusTone(drawerCustomer.status)} dot>{drawerCustomer.status}</Badge>}
        >
          {drawerCustomer && (
            <div className="space-y-4 text-xs">
              <div className="flex items-center gap-2 text-slate-700">
                <Phone className="w-4 h-4 text-slate-400" /> {drawerCustomer.phone}
              </div>
              {drawerCustomer.status === 'Flagged' && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2 text-red-800">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>Multiple high-value refund claims flagged for manual trust review.</span>
                </div>
              )}
            </div>
          )}
        </Drawer>
      </div>
    );
  }

  // Delivery Partner Management
  const riderColumns: Column<RiderRecord>[] = [
    {
      key: 'name',
      header: 'Delivery Partner',
      sortable: true,
      sortValue: (r) => r.name,
      render: (r) => (
        <div>
          <div className="font-semibold text-slate-900">{r.name}</div>
          <div className="text-xs text-slate-500">{r.vehicle}</div>
        </div>
      ),
    },
    { key: 'zone', header: 'Zone', render: (r) => <span className="text-xs">{r.zone}</span> },
    {
      key: 'deliveries',
      header: 'Completed',
      sortable: true,
      align: 'right',
      sortValue: (r) => r.deliveriesCompleted,
      render: (r) => <span className="font-mono tabular-nums">{r.deliveriesCompleted}</span>,
    },
    {
      key: 'rating',
      header: 'Rating',
      align: 'right',
      render: (r) => <span className="font-mono text-xs">{r.rating > 0 ? `★ ${r.rating}` : 'New'}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (r) => <Badge tone={statusTone(r.status)} dot>{r.status}</Badge>,
    },
  ];

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Delivery Partner Management"
        description="Fleet availability, KYC onboarding status, zone assignments, and weekly rider earnings."
      />
      <DataTable
        data={DEMO_RIDERS}
        columns={riderColumns}
        keyField="id"
        uiState={uiState}
        searchPlaceholder="Search rider, vehicle or zone..."
        searchFilter={(r, q) =>
          r.name.toLowerCase().includes(q) || r.zone.toLowerCase().includes(q) || r.vehicle.toLowerCase().includes(q)
        }
        filterOptions={[
          { label: 'All', value: 'all' },
          { label: 'Online', value: 'Online' },
          { label: 'On Delivery', value: 'On Delivery' },
          { label: 'KYC Pending', value: 'KYC Pending' },
        ]}
        filterMatch={(r, f) => r.status === f}
        onRowClick={(r) => setDrawerRider(r)}
      />
      <Drawer
        open={Boolean(drawerRider)}
        onClose={() => setDrawerRider(null)}
        title={drawerRider?.name || ''}
        subtitle={`${drawerRider?.id} · ${drawerRider?.zone}`}
        headerBadge={drawerRider && <Badge tone={statusTone(drawerRider.status)} dot>{drawerRider.status}</Badge>}
      >
        {drawerRider && (
          <div className="space-y-4 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="text-slate-500">Assigned Vehicle</div>
              <div className="font-semibold text-slate-900">{drawerRider.vehicle}</div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Card padding="sm">
                <div className="text-slate-500">Deliveries</div>
                <div className="text-lg font-bold text-slate-900 tabular-nums">{drawerRider.deliveriesCompleted}</div>
              </Card>
              <Card padding="sm">
                <div className="text-slate-500">Week Earnings</div>
                <div className="text-lg font-bold text-slate-900 tabular-nums">${drawerRider.earningsWeek}</div>
              </Card>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
};
