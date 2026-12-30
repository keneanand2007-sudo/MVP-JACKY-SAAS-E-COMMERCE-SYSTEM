import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Clock,
  DollarSign,
  Eye,
  Package,
  ShoppingBag,
  Timer,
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
  MiniAreaChart,
  SectionHeader,
  StatCard,
  Tabs,
  useToast,
} from '../../../design-system/components';
import { DEMO_ORDERS, DEMO_PRODUCTS, OrderRecord } from '../../../data/demoData';

export type MerchantOpsRoute =
  | 'dashboard'
  | 'orders-incoming'
  | 'order-detail'
  | 'order-prep'
  | 'orders-history'
  | 'cancellations';

export const MerchantOperationsScreens: React.FC<{
  route: MerchantOpsRoute;
  storeOnline: boolean;
  onToggleStoreOnline: (v: boolean) => void;
  uiState: 'ready' | 'loading' | 'empty' | 'error';
  onNavigate: (r: string) => void;
}> = ({ route, storeOnline, onToggleStoreOnline, uiState, onNavigate }) => {
  const { pushToast } = useToast();
  const [orders, setOrders] = useState<OrderRecord[]>(DEMO_ORDERS);
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord>(DEMO_ORDERS[0]);
  const [cancelOrder, setCancelOrder] = useState<OrderRecord | null>(null);
  const [prepChecklist, setPrepChecklist] = useState<Record<string, boolean>>({});

  const updateOrderStatus = (id: string, nextStatus: OrderRecord['status']) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: nextStatus } : o)));
    if (selectedOrder.id === id) {
      setSelectedOrder((prev) => ({ ...prev, status: nextStatus }));
    }
    pushToast({ tone: 'success', title: `Order ${id} moved to ${nextStatus}` });
  };

  const orderTone = (s: OrderRecord['status']) => {
    if (s === 'New') return 'warning';
    if (s === 'Preparing') return 'info';
    if (s === 'Ready' || s === 'Delivered') return 'success';
    if (s === 'Cancelled') return 'error';
    return 'neutral';
  };

  const incoming = orders.filter((o) => o.status === 'New' || o.status === 'Preparing' || o.status === 'Ready');
  const lowStockItems = DEMO_PRODUCTS.filter((p) => p.stock <= p.lowStockThreshold);

  if (route === 'dashboard') {
    const salesData = [
      { label: '9am', value: 420 },
      { label: '11am', value: 890 },
      { label: '1pm', value: 1450 },
      { label: '3pm', value: 1120 },
      { label: '5pm', value: 1680 },
      { label: '7pm', value: 2140 },
    ];

    return (
      <div className="space-y-6">
        <SectionHeader
          title="Store Operations Dashboard"
          description="Live fulfillment queue, stock alerts, and today's revenue for FreshBasket — Indiranagar 100ft."
          badge={
            <Badge tone={storeOnline ? 'success' : 'error'} dot>
              {storeOnline ? 'Accepting Orders' : 'Store Paused'}
            </Badge>
          }
          action={
            <>
              <Button
                variant={storeOnline ? 'outline' : 'success'}
                size="sm"
                onClick={() => {
                  onToggleStoreOnline(!storeOnline);
                  pushToast({
                    tone: storeOnline ? 'warning' : 'success',
                    title: storeOnline ? 'Store paused for incoming orders' : 'Store is now LIVE',
                  });
                }}
              >
                {storeOnline ? 'Pause Incoming Orders' : 'Resume Store'}
              </Button>
              <Button size="sm" onClick={() => onNavigate('orders-incoming')}>
                Live Orders ({incoming.length})
              </Button>
            </>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            title="Pending / Active Orders"
            value={incoming.length}
            delta="1 New"
            deltaType="neutral"
            subtitle="Action needed now"
            icon={<ShoppingBag className="w-4 h-4" />}
            onClick={() => onNavigate('orders-incoming')}
          />
          <StatCard
            title="Today's Net Sales"
            value="$6,420"
            delta="+14.8%"
            deltaType="positive"
            subtitle="184 orders"
            icon={<DollarSign className="w-4 h-4" />}
            onClick={() => onNavigate('earnings')}
          />
          <StatCard
            title="Avg Prep Time"
            value="8.2 min"
            delta="-45s"
            deltaType="positive"
            subtitle="Target < 10 min"
            icon={<Timer className="w-4 h-4" />}
            onClick={() => onNavigate('order-prep')}
          />
          <StatCard
            title="Low / Out of Stock"
            value={lowStockItems.length}
            delta="Urgent"
            deltaType="negative"
            subtitle="SKUs need restock"
            icon={<AlertTriangle className="w-4 h-4" />}
            onClick={() => onNavigate('low-stock')}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Urgent Incoming Queue */}
          <Card className="lg:col-span-2 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">Action Required — Live Order Queue</h2>
              <button
                type="button"
                onClick={() => onNavigate('orders-incoming')}
                className="text-xs font-medium text-accent hover:underline cursor-pointer"
              >
                Open full board
              </button>
            </div>
            <div className="space-y-2.5">
              {incoming.map((o) => (
                <div
                  key={o.id}
                  className="p-3.5 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-slate-900">{o.id}</span>
                      <Badge tone={orderTone(o.status)} dot>{o.status}</Badge>
                      <span className="text-[11px] text-slate-500">{o.placedAt}</span>
                    </div>
                    <div className="text-xs text-slate-700">
                      <strong>{o.customerName}</strong> · {o.items.map((i) => `${i.qty}× ${i.name}`).join(', ')}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-sm font-bold text-slate-900 mr-1">${o.total.toFixed(2)}</span>
                    {o.status === 'New' && (
                      <Button size="xs" variant="success" onClick={() => updateOrderStatus(o.id, 'Preparing')}>
                        Accept & Prep
                      </Button>
                    )}
                    {o.status === 'Preparing' && (
                      <Button size="xs" onClick={() => updateOrderStatus(o.id, 'Ready')}>
                        Mark Ready
                      </Button>
                    )}
                    <Button
                      size="xs"
                      variant="outline"
                      onClick={() => {
                        setSelectedOrder(o);
                        onNavigate('order-detail');
                      }}
                    >
                      Inspect
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Low Stock & Sales Pulse */}
          <div className="space-y-4">
            <Card>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold text-slate-900">Stock Shortages</h2>
                <button
                  type="button"
                  onClick={() => onNavigate('low-stock')}
                  className="text-xs font-medium text-accent hover:underline cursor-pointer"
                >
                  Restock
                </button>
              </div>
              <div className="space-y-2">
                {lowStockItems.map((p) => (
                  <div key={p.id} className="flex items-center justify-between text-xs p-2 rounded-lg bg-red-50/60 border border-red-100">
                    <span className="font-medium text-slate-900 truncate">{p.emoji} {p.name}</span>
                    <Badge tone={p.stock === 0 ? 'error' : 'warning'}>{p.stock} left</Badge>
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <h2 className="text-sm font-bold text-slate-900 mb-1">Hourly Sales Velocity</h2>
              <MiniAreaChart data={salesData} height={135} />
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (route === 'orders-incoming') {
    return (
      <div className="space-y-5">
        <SectionHeader
          title="Incoming Orders"
          description="Real-time order pipeline grouped by acceptance, preparation, and rider handover."
          action={
            <Button size="sm" variant="outline" onClick={() => onNavigate('order-prep')}>
              Kitchen / Pack Station View
            </Button>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {(['New', 'Preparing', 'Ready'] as const).map((col) => {
            const list = orders.filter((o) => o.status === col);
            return (
              <div key={col} className="bg-slate-100/70 border border-slate-200/80 rounded-xl p-3.5 space-y-3">
                <div className="flex items-center justify-between px-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-700">{col}</span>
                  <Badge tone={orderTone(col)}>{list.length}</Badge>
                </div>
                {list.map((o) => (
                  <Card key={o.id} padding="sm" className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-slate-900">{o.id}</span>
                      <span className="text-[11px] text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {o.placedAt}
                      </span>
                    </div>
                    <div className="text-xs text-slate-700">
                      <div className="font-semibold text-slate-900">{o.customerName}</div>
                      <ul className="mt-1 space-y-0.5 text-slate-600">
                        {o.items.map((it, idx) => (
                          <li key={idx}>
                            {it.qty}× {it.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-slate-900">${o.total.toFixed(2)}</span>
                      <div className="flex items-center gap-1.5">
                        {col === 'New' && (
                          <>
                            <Button size="xs" variant="ghost" onClick={() => setCancelOrder(o)}>
                              <X className="w-3.5 h-3.5 text-red-600" />
                            </Button>
                            <Button size="xs" variant="success" onClick={() => updateOrderStatus(o.id, 'Preparing')}>
                              Accept
                            </Button>
                          </>
                        )}
                        {col === 'Preparing' && (
                          <Button size="xs" onClick={() => updateOrderStatus(o.id, 'Ready')}>
                            Ready for Pickup
                          </Button>
                        )}
                        {col === 'Ready' && (
                          <Button size="xs" variant="outline" onClick={() => updateOrderStatus(o.id, 'Delivered')}>
                            Handed to Rider
                          </Button>
                        )}
                        <Button
                          size="xs"
                          variant="ghost"
                          onClick={() => {
                            setSelectedOrder(o);
                            onNavigate('order-detail');
                          }}
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            );
          })}
        </div>

        <ConfirmDialog
          open={Boolean(cancelOrder)}
          onClose={() => setCancelOrder(null)}
          onConfirm={() => cancelOrder && updateOrderStatus(cancelOrder.id, 'Cancelled')}
          title="Reject / Cancel Order"
          message={`Cancel order ${cancelOrder?.id} for ${cancelOrder?.customerName}? Customer payment will be automatically refunded.`}
          confirmLabel="Cancel Order"
          tone="danger"
        />
      </div>
    );
  }

  if (route === 'order-detail') {
    const o = selectedOrder;
    return (
      <div className="space-y-5">
        <Breadcrumbs
          items={[
            { label: 'Incoming Orders', onClick: () => onNavigate('orders-incoming') },
            { label: o.id },
          ]}
        />
        <SectionHeader
          title={`Order ${o.id}`}
          description={`Placed ${o.placedAt} · ${o.paymentMethod}`}
          badge={<Badge tone={orderTone(o.status)} dot>{o.status}</Badge>}
          action={
            <>
              <Button variant="outline" size="sm" onClick={() => onNavigate('order-prep')}>
                Open Packing View
              </Button>
              {o.status === 'New' && (
                <Button size="sm" onClick={() => updateOrderStatus(o.id, 'Preparing')}>
                  Start Preparing
                </Button>
              )}
            </>
          }
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <Card className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-slate-900">Line Items</h3>
            <div className="divide-y divide-slate-100">
              {o.items.map((it, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between text-sm">
                  <div>
                    <div className="font-semibold text-slate-900">{it.qty}× {it.name}</div>
                    {it.variant && <div className="text-xs text-slate-500">Variant: {it.variant}</div>}
                  </div>
                  <div className="font-mono font-semibold tabular-nums">${(it.qty * it.price).toFixed(2)}</div>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-200 flex justify-between text-sm font-bold">
              <span>Order Total</span>
              <span className="font-mono tabular-nums">${o.total.toFixed(2)}</span>
            </div>
          </Card>

          <Card className="space-y-3 text-xs">
            <h3 className="text-sm font-bold text-slate-900">Customer & Rider</h3>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="font-semibold text-slate-900">{o.customerName}</div>
              <div className="text-slate-600">{o.customerPhone}</div>
              <div className="text-slate-500">{o.address}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-slate-500">Assigned Rider</div>
              <div className="font-semibold text-slate-900">{o.riderName || 'Searching nearby rider...'}</div>
              <div className="font-mono text-slate-600">Handover OTP: {o.otp}</div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (route === 'order-prep') {
    const prepOrders = orders.filter((o) => o.status === 'Preparing' || o.status === 'New');
    return (
      <div className="space-y-5">
        <SectionHeader
          title="Order Preparation Station"
          description="Tap each picked item to verify bag completeness before handing off to the delivery partner."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {prepOrders.map((o) => (
            <Card key={o.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Package className="w-4 h-4 text-accent" />
                  <span className="font-mono text-sm font-bold">{o.id}</span>
                </div>
                <Badge tone="warning">ETA {o.etaMins}m</Badge>
              </div>
              <div className="space-y-2">
                {o.items.map((it, idx) => {
                  const k = `${o.id}-${idx}`;
                  const checked = Boolean(prepChecklist[k]);
                  return (
                    <label
                      key={k}
                      className={[
                        'flex items-center justify-between p-2.5 rounded-lg border cursor-pointer text-xs',
                        checked ? 'bg-emerald-50 border-emerald-200 line-through text-slate-500' : 'bg-white border-slate-200 text-slate-900',
                      ].join(' ')}
                    >
                      <span className="flex items-center gap-2 font-medium">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => setPrepChecklist((prev) => ({ ...prev, [k]: e.target.checked }))}
                          className="accent-emerald-600"
                        />
                        {it.qty}× {it.name}
                      </span>
                      <span>{it.variant}</span>
                    </label>
                  );
                })}
              </div>
              <Button
                fullWidth
                size="sm"
                leftIcon={<Check className="w-3.5 h-3.5" />}
                onClick={() => updateOrderStatus(o.id, 'Ready')}
              >
                Seal Bag & Notify Rider
              </Button>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Order History or Cancellations
  const isCancels = route === 'cancellations';
  const tableData = isCancels ? orders.filter((o) => o.status === 'Cancelled') : orders;
  const cols: Column<OrderRecord>[] = [
    {
      key: 'id',
      header: 'Order ID',
      render: (o) => <span className="font-mono text-xs font-bold text-slate-900">{o.id}</span>,
    },
    {
      key: 'customer',
      header: 'Customer',
      render: (o) => (
        <div>
          <div className="text-xs font-semibold text-slate-900">{o.customerName}</div>
          <div className="text-[11px] text-slate-500">{o.placedAt}</div>
        </div>
      ),
    },
    { key: 'payment', header: 'Payment', render: (o) => <span className="text-xs">{o.paymentMethod}</span> },
    {
      key: 'total',
      header: 'Total',
      align: 'right',
      render: (o) => <span className="font-mono font-semibold tabular-nums">${o.total.toFixed(2)}</span>,
    },
    { key: 'status', header: 'Status', render: (o) => <Badge tone={orderTone(o.status)} dot>{o.status}</Badge> },
  ];

  return (
    <div className="space-y-5">
      <SectionHeader
        title={isCancels ? 'Cancellations & Refunds' : 'Order History'}
        description={
          isCancels
            ? 'Track cancelled orders, merchant vs customer reasons, and refund statuses.'
            : 'Search and inspect historical store orders.'
        }
        action={
          <Tabs
            variant="pill"
            activeId={isCancels ? 'cancellations' : 'orders-history'}
            onChange={onNavigate}
            items={[
              { id: 'orders-history', label: 'All Orders' },
              { id: 'cancellations', label: 'Cancellations' },
            ]}
          />
        }
      />
      <DataTable
        data={tableData}
        columns={cols}
        keyField="id"
        uiState={uiState}
        searchPlaceholder="Search order ID or customer..."
        searchFilter={(o, q) => o.id.toLowerCase().includes(q) || o.customerName.toLowerCase().includes(q)}
        onRowClick={(o) => {
          setSelectedOrder(o);
          onNavigate('order-detail');
        }}
      />
    </div>
  );
};
