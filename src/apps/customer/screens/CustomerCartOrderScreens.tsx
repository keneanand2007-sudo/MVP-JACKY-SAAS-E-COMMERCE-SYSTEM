import React, { useState } from 'react';
import {
  ArrowLeft,
  Bike,
  CheckCircle2,
  CreditCard,
  Heart,
  HelpCircle,
  MapPin,
  Minus,
  Phone,
  Plus,
  RefreshCw,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  User,
} from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  Toggle,
  useToast,
} from '../../../design-system/components';
import { DEMO_ORDERS, DEMO_PRODUCTS, OrderRecord, ProductItem } from '../../../data/demoData';

export interface CartItem {
  product: ProductItem;
  qty: number;
  variantLabel?: string;
  addonLabels?: string[];
  unitPrice: number;
}

export type CustomerPostRoute =
  | 'cart'
  | 'address-manage'
  | 'checkout'
  | 'payment-select'
  | 'order-confirm'
  | 'order-tracking'
  | 'orders'
  | 'order-detail'
  | 'order-cancel'
  | 'refund-status'
  | 'wishlist'
  | 'profile'
  | 'settings'
  | 'help';

export const CustomerCartOrderScreens: React.FC<{
  route: CustomerPostRoute;
  cart: CartItem[];
  onUpdateQty: (idx: number, delta: number) => void;
  onClearCart: () => void;
  selectedAddress: string;
  onSelectAddress: (a: string) => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onNavigate: (r: string) => void;
}> = ({
  route,
  cart,
  onUpdateQty,
  onClearCart,
  selectedAddress,
  onSelectAddress,
  wishlistIds,
  onToggleWishlist,
  onNavigate,
}) => {
  const { pushToast } = useToast();
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'wallet' | 'cod'>('upi');
  const [selectedOrder, setSelectedOrder] = useState<OrderRecord>(DEMO_ORDERS[0]);
  const [cancelReason, setCancelReason] = useState('Ordered by mistake');
  const [pushNotifs, setPushNotifs] = useState(true);
  const [wishlistScopeEnabled, setWishlistScopeEnabled] = useState(true);
  const [newLabel, setNewLabel] = useState('Gym / Studio');
  const [newAddr, setNewAddr] = useState('22, 80 Feet Road, Indiranagar');

  const subtotal = cart.reduce((s, c) => s + c.unitPrice * c.qty, 0);
  const deliveryFee = subtotal >= 15 || subtotal === 0 ? 0 : 1.99;
  const total = subtotal + deliveryFee;

  if (route === 'cart') {
    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-bold text-slate-900">Your Cart</h1>
          <Badge tone="accent">{cart.reduce((s, c) => s + c.qty, 0)} items</Badge>
        </div>

        {cart.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="w-5 h-5" />}
            title="Your Quickery cart is empty"
            description="Add fresh produce, bakery items, or daily essentials for 15-min delivery."
            actionLabel="Browse Stores"
            onAction={() => onNavigate('home')}
          />
        ) : (
          <>
            <div className="space-y-2.5">
              {cart.map((item, idx) => (
                <Card key={`${item.product.id}-${idx}`} padding="sm" className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-slate-100 flex items-center justify-center text-2xl shrink-0">
                      {item.product.emoji}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 truncate">{item.product.name}</div>
                      <div className="text-[11px] text-slate-500 truncate">
                        {item.variantLabel || item.product.unit}
                      </div>
                      <div className="text-xs font-mono font-bold text-orange-600 mt-0.5">
                        ${(item.unitPrice * item.qty).toFixed(2)}
                      </div>
                    </div>
                  </div>
                  <div className="inline-flex items-center border border-slate-200 rounded-xl bg-slate-50 shrink-0">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(idx, -1)}
                      className="p-2 text-slate-700 hover:bg-slate-200/60 rounded-l-xl cursor-pointer"
                    >
                      {item.qty === 1 ? <Trash2 className="w-3.5 h-3.5 text-red-500" /> : <Minus className="w-3.5 h-3.5" />}
                    </button>
                    <span className="px-2.5 text-xs font-mono font-bold">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(idx, 1)}
                      className="p-2 text-slate-700 hover:bg-slate-200/60 rounded-r-xl cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </Card>
              ))}
            </div>

            <Card padding="sm" className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Item Subtotal</span>
                <span className="font-mono">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Express Delivery</span>
                <span className="font-mono text-emerald-700 font-semibold">
                  {deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}
                </span>
              </div>
              <div className="pt-2 border-t border-slate-100 flex justify-between text-sm font-extrabold text-slate-900">
                <span>To Pay</span>
                <span className="font-mono">${total.toFixed(2)}</span>
              </div>
            </Card>

            <Button fullWidth size="lg" onClick={() => onNavigate('checkout')}>
              Proceed to Checkout · ${total.toFixed(2)}
            </Button>
          </>
        )}
      </div>
    );
  }

  if (route === 'address-manage') {
    return (
      <div className="p-4 space-y-4">
        <button type="button" onClick={() => onNavigate('address-select')} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> Address Management
        </button>
        <Card className="space-y-3">
          <h2 className="text-sm font-bold text-slate-900">Add New Delivery Address</h2>
          <Input label="Address Tag" value={newLabel} onChange={(e) => setNewLabel(e.target.value)} />
          <Input label="Full Street Address & Apt" value={newAddr} onChange={(e) => setNewAddr(e.target.value)} />
          <Button
            fullWidth
            onClick={() => {
              onSelectAddress(newAddr);
              pushToast({ tone: 'success', title: `Saved "${newLabel}" address` });
              onNavigate('checkout');
            }}
          >
            Save & Deliver Here
          </Button>
        </Card>
      </div>
    );
  }

  if (route === 'checkout' || route === 'payment-select') {
    const methods = [
      { id: 'upi' as const, label: 'Instant UPI / QR', sub: 'GPay, PhonePe, Paytm' },
      { id: 'card' as const, label: 'Credit / Debit Card', sub: 'Visa •••• 4242' },
      { id: 'wallet' as const, label: 'Quickery Wallet', sub: 'Balance: $42.50' },
      { id: 'cod' as const, label: 'Pay on Delivery', sub: 'UPI or Cash at doorstep' },
    ];

    if (route === 'payment-select') {
      return (
        <div className="p-4 space-y-4">
          <button type="button" onClick={() => onNavigate('checkout')} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Select Payment Method
          </button>
          <div className="space-y-2.5">
            {methods.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setPaymentMethod(m.id);
                  onNavigate('checkout');
                }}
                className={[
                  'w-full p-3.5 rounded-xl border text-left flex items-center justify-between cursor-pointer',
                  paymentMethod === m.id ? 'bg-orange-50 border-orange-500' : 'bg-white border-slate-200',
                ].join(' ')}
              >
                <div>
                  <div className="text-sm font-bold text-slate-900">{m.label}</div>
                  <div className="text-xs text-slate-500">{m.sub}</div>
                </div>
                {paymentMethod === m.id && <Badge tone="accent">Selected</Badge>}
              </button>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => onNavigate('cart')} className="p-2 rounded-xl bg-white border border-slate-200 cursor-pointer">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <h1 className="text-lg font-bold text-slate-900">Checkout</h1>
        </div>

        <Card padding="sm" className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold text-slate-900">Delivering to Home (14 mins)</div>
              <div className="text-xs text-slate-500">{selectedAddress}</div>
            </div>
          </div>
          <button type="button" onClick={() => onNavigate('address-select')} className="text-xs font-semibold text-orange-600 cursor-pointer">
            Change
          </button>
        </Card>

        <Card padding="sm" className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <CreditCard className="w-4 h-4 text-orange-600" />
            <div>
              <div className="text-xs font-bold text-slate-900">
                {methods.find((m) => m.id === paymentMethod)?.label}
              </div>
              <div className="text-[11px] text-slate-500">
                {methods.find((m) => m.id === paymentMethod)?.sub}
              </div>
            </div>
          </div>
          <button type="button" onClick={() => onNavigate('payment-select')} className="text-xs font-semibold text-orange-600 cursor-pointer">
            Switch
          </button>
        </Card>

        <Card padding="sm" className="space-y-1.5 text-xs">
          <div className="flex justify-between text-slate-600">
            <span>Basket ({cart.reduce((s, c) => s + c.qty, 0)} items)</span>
            <span className="font-mono">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Delivery Partner Fee</span>
            <span className="font-mono">{deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}</span>
          </div>
          <div className="pt-2 border-t border-slate-100 flex justify-between text-sm font-extrabold text-slate-900">
            <span>Total Payable</span>
            <span className="font-mono">${total.toFixed(2)}</span>
          </div>
        </Card>

        <Button
          fullWidth
          size="lg"
          onClick={() => {
            onClearCart();
            pushToast({ tone: 'success', title: 'Order #ORD-98415 placed!' });
            onNavigate('order-confirm');
          }}
        >
          Place Order · ${total.toFixed(2)}
        </Button>
      </div>
    );
  }

  if (route === 'order-confirm') {
    return (
      <div className="p-6 min-h-full bg-white flex flex-col justify-between text-center">
        <div className="my-auto space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900">Order Confirmed!</h1>
          <p className="text-xs text-slate-600 max-w-xs mx-auto">
            Order <span className="font-mono font-bold text-slate-900">#ORD-98415</span> is being packed at FreshBasket — Indiranagar.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-orange-50 border border-orange-200 text-xs font-bold text-orange-800">
            Estimated arrival: 13 mins · Handover OTP <span className="font-mono text-sm">4829</span>
          </div>
        </div>
        <div className="space-y-2.5">
          <Button fullWidth size="lg" onClick={() => onNavigate('order-tracking')}>
            Track Order Live
          </Button>
          <Button fullWidth variant="outline" onClick={() => onNavigate('home')}>
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  if (route === 'order-tracking') {
    const steps = [
      { label: 'Order Confirmed', time: '13:32', done: true },
      { label: 'Packed & Sealed by Store', time: '13:35', done: true },
      { label: 'Karthik is on the way (1.1 km away)', time: 'ETA 6 mins', active: true },
      { label: 'Delivered at Palm Grove Residency', time: 'Pending', done: false },
    ];
    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-bold text-slate-900">Live Order Tracking</h1>
          <Badge tone="info" dot>On the way</Badge>
        </div>

        {/* Stylized Live Map Preview */}
        <div className="h-44 rounded-2xl bg-gradient-to-br from-slate-100 to-orange-50 border border-slate-200 relative overflow-hidden p-4 flex flex-col justify-between">
          <svg viewBox="0 0 320 120" className="absolute inset-0 w-full h-full opacity-50">
            <path d="M 30 95 Q 110 25 200 65 T 290 30" fill="none" stroke="#ea580c" strokeWidth="3" strokeDasharray="6 4" />
            <circle cx="30" cy="95" r="6" fill="#059669" />
            <circle cx="195" cy="64" r="7" fill="#ea580c" />
            <circle cx="290" cy="30" r="6" fill="#0f172a" />
          </svg>
          <div className="relative z-10 flex justify-between items-center">
            <Badge tone="accent">Store → Home · 1.1 km</Badge>
            <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-mono font-bold">
              6 mins
            </span>
          </div>
          <div className="relative z-10 bg-white/95 backdrop-blur rounded-xl p-2.5 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center">
                <Bike className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">Karthik Gowda · ★ 4.94</div>
                <div className="text-[11px] text-slate-500">Delivery OTP: <span className="font-mono font-bold text-slate-900">4829</span></div>
              </div>
            </div>
            <Button size="xs" variant="outline" leftIcon={<Phone className="w-3 h-3" />} onClick={() => pushToast({ tone: 'info', title: 'Calling rider (UI Preview)' })}>
              Call
            </Button>
          </div>
        </div>

        <Card padding="sm" className="space-y-3">
          {steps.map((st) => (
            <div key={st.label} className="flex items-start gap-3">
              <div
                className={[
                  'w-3 h-3 rounded-full mt-1 shrink-0',
                  st.done ? 'bg-emerald-500' : st.active ? 'bg-orange-500 ring-4 ring-orange-100' : 'bg-slate-200',
                ].join(' ')}
              />
              <div className="flex-1 flex justify-between text-xs">
                <span className={st.done || st.active ? 'font-semibold text-slate-900' : 'text-slate-400'}>
                  {st.label}
                </span>
                <span className="font-mono text-[11px] text-slate-500">{st.time}</span>
              </div>
            </div>
          ))}
        </Card>

        <div className="flex gap-2">
          <Button fullWidth variant="outline" size="sm" onClick={() => onNavigate('order-cancel')}>
            Cancel Order
          </Button>
          <Button fullWidth size="sm" onClick={() => onNavigate('order-detail')}>
            View Order Receipt
          </Button>
        </div>
      </div>
    );
  }

  if (route === 'orders' || route === 'order-detail') {
    if (route === 'order-detail') {
      const o = selectedOrder;
      return (
        <div className="p-4 space-y-4">
          <button type="button" onClick={() => onNavigate('orders')} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Order {o.id}
          </button>
          <Card className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-bold text-slate-900">{o.storeName}</div>
                <div className="text-xs text-slate-500">{o.placedAt}</div>
              </div>
              <Badge tone={o.status === 'Delivered' ? 'success' : o.status === 'Cancelled' ? 'error' : 'info'} dot>
                {o.status}
              </Badge>
            </div>
            <div className="divide-y divide-slate-100 text-xs">
              {o.items.map((it, idx) => (
                <div key={idx} className="py-2 flex justify-between">
                  <span>{it.qty}× {it.name}</span>
                  <span className="font-mono font-semibold">${(it.qty * it.price).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-slate-100 flex justify-between text-sm font-bold">
              <span>Total Paid</span>
              <span className="font-mono">${o.total.toFixed(2)}</span>
            </div>
          </Card>
          <div className="flex gap-2">
            {o.status === 'Cancelled' ? (
              <Button fullWidth onClick={() => onNavigate('refund-status')}>View Refund Status</Button>
            ) : (
              <Button fullWidth variant="outline" onClick={() => onNavigate('order-cancel')}>Need to Cancel?</Button>
            )}
          </div>
        </div>
      );
    }

    return (
      <div className="p-4 space-y-4">
        <h1 className="text-lg font-bold text-slate-900">Order History</h1>
        <div className="space-y-2.5">
          {DEMO_ORDERS.map((o) => (
            <Card
              key={o.id}
              padding="sm"
              hoverable
              onClick={() => {
                setSelectedOrder(o);
                onNavigate('order-detail');
              }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-900">{o.id}</span>
                <Badge tone={o.status === 'Delivered' ? 'success' : o.status === 'Cancelled' ? 'error' : 'info'} dot>
                  {o.status}
                </Badge>
              </div>
              <div className="text-xs text-slate-700">{o.storeName}</div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>{o.placedAt}</span>
                <span className="font-mono font-bold text-slate-900">${o.total.toFixed(2)}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 'order-cancel' || route === 'refund-status') {
    if (route === 'refund-status') {
      return (
        <div className="p-4 space-y-4">
          <button type="button" onClick={() => onNavigate('orders')} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Refund Status
          </button>
          <Card className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-bold text-slate-900">Refund Processed</span>
              </div>
              <Badge tone="success">Completed</Badge>
            </div>
            <div className="text-2xl font-extrabold font-mono text-slate-900">$9.80</div>
            <p className="text-xs text-slate-600">
              Refunded to original payment method (Card •••• 4242). Reference ID: <span className="font-mono">RFND-77210</span>.
            </p>
          </Card>
        </div>
      );
    }

    return (
      <div className="p-4 space-y-4">
        <button type="button" onClick={() => onNavigate('order-tracking')} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> Cancel Order
        </button>
        <Card className="space-y-3">
          <h1 className="text-base font-bold text-slate-900">Why are you cancelling?</h1>
          {['Ordered by mistake', 'Delivery taking too long', 'Want to change delivery address'].map((r) => (
            <label key={r} className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 text-xs font-medium cursor-pointer">
              <input
                type="radio"
                name="cancelReason"
                checked={cancelReason === r}
                onChange={() => setCancelReason(r)}
                className="accent-orange-600"
              />
              {r}
            </label>
          ))}
          <Button
            fullWidth
            variant="danger"
            onClick={() => {
              pushToast({ tone: 'warning', title: 'Order cancelled · Instant refund initiated' });
              onNavigate('refund-status');
            }}
          >
            Confirm Cancellation
          </Button>
        </Card>
      </div>
    );
  }

  if (route === 'wishlist') {
    const wishedProducts = DEMO_PRODUCTS.filter((p) => wishlistIds.includes(p.id));
    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-slate-900">Saved Wishlist</h1>
            <p className="text-[11px] text-slate-500">Approved scope module (toggleable in Settings)</p>
          </div>
          <Badge tone="accent">{wishedProducts.length} saved</Badge>
        </div>
        {!wishlistScopeEnabled ? (
          <EmptyState
            title="Wishlist disabled in product scope"
            description="Wishlist is hidden when not included in the approved tenant scope."
            actionLabel="Enable Wishlist Preview"
            onAction={() => setWishlistScopeEnabled(true)}
          />
        ) : wishedProducts.length === 0 ? (
          <EmptyState
            icon={<Heart className="w-5 h-5" />}
            title="No saved favorites yet"
            description="Tap the heart icon on any product card to save it here."
            actionLabel="Explore Products"
            onAction={() => onNavigate('home')}
          />
        ) : (
          <div className="space-y-2.5">
            {wishedProducts.map((p) => (
              <Card key={p.id} padding="sm" className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{p.emoji}</span>
                  <div>
                    <div className="text-xs font-bold text-slate-900">{p.name}</div>
                    <div className="text-xs font-mono text-orange-600">${p.price.toFixed(2)}</div>
                  </div>
                </div>
                <Button size="xs" variant="outline" onClick={() => onToggleWishlist(p.id)}>
                  Remove
                </Button>
              </Card>
            ))}
          </div>
        )}
      </div>
    );
  }

  if (route === 'settings') {
    return (
      <div className="p-4 space-y-4">
        <button type="button" onClick={() => onNavigate('profile')} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> App Settings
        </button>
        <Card className="space-y-4">
          <Toggle checked={pushNotifs} onChange={setPushNotifs} label="Order Status Push Alerts" description="Notify when rider arrives at gate" />
          <Toggle checked={wishlistScopeEnabled} onChange={setWishlistScopeEnabled} label="Wishlist Feature (Scope Preview)" description="Show saved wishlist tab when approved" />
        </Card>
      </div>
    );
  }

  if (route === 'help') {
    return (
      <div className="p-4 space-y-4">
        <button type="button" onClick={() => onNavigate('profile')} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> Help & Support
        </button>
        <Card className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <HelpCircle className="w-4 h-4 text-orange-600" /> 24/7 Order Assistance
          </div>
          {['Missing or damaged item in order', 'Payment deducted but order failed', 'Update delivery instructions'].map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => pushToast({ tone: 'info', title: 'Support chat opened (UI Preview)', description: topic })}
              className="w-full p-3 rounded-xl border border-slate-200 text-left text-xs font-medium text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              {topic}
            </button>
          ))}
        </Card>
      </div>
    );
  }

  // Profile
  return (
    <div className="p-4 space-y-4">
      <Card className="flex items-center gap-3.5">
        <div className="w-12 h-12 rounded-2xl bg-orange-600 text-white font-bold flex items-center justify-center">
          AS
        </div>
        <div>
          <div className="text-base font-bold text-slate-900">Ananya Sharma</div>
          <div className="text-xs text-slate-500">+91 98450 11223 · Quickery Plus</div>
        </div>
      </Card>
      <div className="space-y-2">
        {[
          { label: 'Order History & Refunds', icon: <ShoppingBag className="w-4 h-4" />, to: 'orders' },
          { label: 'Saved Addresses', icon: <MapPin className="w-4 h-4" />, to: 'address-select' },
          { label: 'Wishlist (Approved Scope)', icon: <Heart className="w-4 h-4" />, to: 'wishlist' },
          { label: 'App Settings', icon: <Settings className="w-4 h-4" />, to: 'settings' },
          { label: 'Help & Support', icon: <HelpCircle className="w-4 h-4" />, to: 'help' },
          { label: 'Onboarding / Auth Flow Preview', icon: <ShieldCheck className="w-4 h-4" />, to: 'splash' },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onNavigate(item.to)}
            className="w-full p-3.5 rounded-xl bg-white border border-slate-200 flex items-center justify-between text-xs font-semibold text-slate-800 hover:border-orange-300 cursor-pointer"
          >
            <span className="flex items-center gap-2.5 text-slate-700">
              {item.icon}
              {item.label}
            </span>
            <User className="w-3.5 h-3.5 text-slate-300" />
          </button>
        ))}
      </div>
    </div>
  );
};
