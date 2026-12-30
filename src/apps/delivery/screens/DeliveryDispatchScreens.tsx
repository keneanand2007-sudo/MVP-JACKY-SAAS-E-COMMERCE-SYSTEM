import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckCircle2,
  MapPin,
  Navigation,
  Package,
  Phone,
  Power,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { Badge, Button, Card, Toggle, useToast } from '../../../design-system/components';

export type DeliveryDispatchRoute =
  | 'dashboard'
  | 'availability-toggle'
  | 'incoming-request'
  | 'assignment-detail'
  | 'accepted-deliveries'
  | 'pickup-detail'
  | 'pickup-verify'
  | 'navigation'
  | 'customer-delivery'
  | 'otp-verify'
  | 'pod'
  | 'failed-delivery';

export const DeliveryDispatchScreens: React.FC<{
  route: DeliveryDispatchRoute;
  isOnline: boolean;
  onToggleOnline: (v: boolean) => void;
  onNavigate: (r: string) => void;
}> = ({ route, isOnline, onToggleOnline, onNavigate }) => {
  const { pushToast } = useToast();
  const [pickupChecked, setPickupChecked] = useState([true, true]);
  const [otp, setOtp] = useState(['4', '8', '2', '9']);
  const [photoCaptured, setPhotoCaptured] = useState(false);
  const [failReason, setFailReason] = useState('Customer phone unreachable after 3 attempts');

  if (route === 'availability-toggle') {
    return (
      <div className="p-4 space-y-5">
        <h1 className="text-lg font-extrabold text-slate-900">Shift Availability</h1>
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isOnline ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'}`}>
                <Power className="w-6 h-6" />
              </div>
              <div>
                <div className="text-base font-extrabold text-slate-900">
                  {isOnline ? 'YOU ARE ONLINE' : 'YOU ARE OFFLINE'}
                </div>
                <div className="text-xs text-slate-500">Zone: Indiranagar Core</div>
              </div>
            </div>
            <Toggle checked={isOnline} onChange={onToggleOnline} />
          </div>
          <Button
            fullWidth
            size="xl"
            variant={isOnline ? 'outline' : 'success'}
            onClick={() => {
              onToggleOnline(!isOnline);
              pushToast({ tone: isOnline ? 'warning' : 'success', title: isOnline ? 'Switched Offline' : 'Online · Receiving orders' });
            }}
          >
            {isOnline ? 'Go Offline' : 'Go Online Now'}
          </Button>
        </Card>
      </div>
    );
  }

  if (route === 'incoming-request') {
    return (
      <div className="min-h-full bg-slate-950 text-white p-5 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Badge tone="warning" className="bg-amber-400 text-slate-950 border-transparent font-extrabold">
              NEW DELIVERY PING · 24s
            </Badge>
            <span className="font-mono text-xs text-slate-400">#ORD-98412</span>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-xs text-slate-400 uppercase font-bold">Estimated Payout</div>
                <div className="text-3xl font-extrabold font-mono text-emerald-400 mt-0.5">$4.80</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-400">Total Trip</div>
                <div className="text-lg font-bold">2.3 km · 12m</div>
              </div>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-800 text-xs">
              <div className="flex items-start gap-2.5">
                <Store className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">PICKUP (0.8 km)</div>
                  <div className="text-slate-300">FreshBasket — Indiranagar 100ft</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">DROP (1.5 km)</div>
                  <div className="text-slate-300">Palm Grove Residency, Indiranagar</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-4">
          <Button
            variant="outline"
            size="xl"
            className="bg-slate-900 text-slate-300 border-slate-700"
            onClick={() => {
              pushToast({ tone: 'info', title: 'Request declined' });
              onNavigate('dashboard');
            }}
          >
            Decline
          </Button>
          <Button
            variant="success"
            size="xl"
            className="col-span-2"
            onClick={() => {
              pushToast({ tone: 'success', title: 'Delivery accepted!' });
              onNavigate('assignment-detail');
            }}
          >
            Accept Delivery
          </Button>
        </div>
      </div>
    );
  }

  if (route === 'assignment-detail' || route === 'accepted-deliveries') {
    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-extrabold text-slate-900">
            {route === 'accepted-deliveries' ? 'Accepted Deliveries (1)' : 'Assignment Details'}
          </h1>
          <Badge tone="info" dot>Active Trip</Badge>
        </div>

        <Card className="space-y-4 border-2 border-amber-400">
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm font-extrabold text-slate-900">#ORD-98412</span>
            <span className="font-mono text-sm font-extrabold text-emerald-700">$4.80 Payout</span>
          </div>
          <div className="space-y-2.5 text-xs">
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
              <div className="font-bold text-amber-950">1. Pickup: FreshBasket — Indiranagar 100ft</div>
              <div className="text-amber-900 mt-0.5">412, 100 Feet Road · 3 items packed</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-bold text-slate-900">2. Drop: Ananya Sharma</div>
              <div className="text-slate-600 mt-0.5">Apt 4B, Palm Grove Residency, Indiranagar</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <Button size="lg" variant="outline" onClick={() => onNavigate('navigation')}>
              Open Route Map
            </Button>
            <Button size="lg" onClick={() => onNavigate('pickup-detail')}>
              Arrived at Store
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  if (route === 'pickup-detail' || route === 'pickup-verify') {
    const isVerify = route === 'pickup-verify';
    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-extrabold text-slate-900">
            {isVerify ? 'Pickup Verification' : 'Pickup Details'}
          </h1>
          <Badge tone="warning">Store #STR-201</Badge>
        </div>

        <Card className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-extrabold text-slate-900">FreshBasket — Indiranagar</div>
              <div className="text-xs text-slate-500">Order #ORD-98412 · Pickup Counter B</div>
            </div>
            <Button size="sm" variant="outline" leftIcon={<Phone className="w-3.5 h-3.5" />} onClick={() => pushToast({ tone: 'info', title: 'Calling store counter' })}>
              Call
            </Button>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950 text-white flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300">Show Store Pickup PIN</span>
            <span className="font-mono text-xl font-extrabold tracking-widest text-amber-400">7104</span>
          </div>

          <div className="space-y-2 pt-1">
            <div className="text-xs font-bold text-slate-700">Verify Sealed Packages:</div>
            {[
              '2× Hass Avocados (Ripe Pack)',
              '1× A2 Grass-Fed Whole Milk (Chilled Bag)',
            ].map((item, i) => (
              <label
                key={item}
                className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-900 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={pickupChecked[i]}
                  onChange={(e) => {
                    const next = [...pickupChecked];
                    next[i] = e.target.checked;
                    setPickupChecked(next);
                  }}
                  className="w-5 h-5 accent-amber-600"
                />
                {item}
              </label>
            ))}
          </div>

          {!isVerify ? (
            <Button fullWidth size="xl" onClick={() => onNavigate('pickup-verify')}>
              Proceed to Pickup Verification
            </Button>
          ) : (
            <Button
              fullWidth
              size="xl"
              variant="success"
              onClick={() => {
                pushToast({ tone: 'success', title: 'Pickup verified! Navigating to customer.' });
                onNavigate('navigation');
              }}
            >
              Confirm Pickup & Start Trip
            </Button>
          )}
        </Card>
      </div>
    );
  }

  if (route === 'navigation' || route === 'customer-delivery') {
    const isDrop = route === 'customer-delivery';
    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-extrabold text-slate-900">
            {isDrop ? 'Customer Delivery Details' : 'Turn-by-Turn Navigation'}
          </h1>
          <Badge tone="success">1.5 km · 6 min</Badge>
        </div>

        {/* Outdoor-Readable High-Contrast Map Panel */}
        <div className="h-52 rounded-2xl bg-slate-900 text-white p-4 flex flex-col justify-between relative overflow-hidden">
          <svg viewBox="0 0 320 140" className="absolute inset-0 w-full h-full opacity-55">
            <path d="M 40 120 L 120 75 L 210 75 L 285 28" fill="none" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
            <circle cx="40" cy="120" r="7" fill="#10b981" />
            <circle cx="285" cy="28" r="8" fill="#ffffff" />
          </svg>
          <div className="relative z-10 flex items-center gap-2 bg-slate-950/85 px-3 py-2 rounded-xl border border-slate-700 w-fit">
            <Navigation className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-extrabold">Turn right onto 12th Main Rd in 220m</span>
          </div>
          <div className="relative z-10 flex items-center justify-between bg-white text-slate-900 p-3 rounded-xl">
            <div>
              <div className="text-xs font-extrabold">Ananya Sharma</div>
              <div className="text-[11px] text-slate-600">Apt 4B, Palm Grove Residency</div>
            </div>
            <Button size="sm" variant="outline" leftIcon={<Phone className="w-3.5 h-3.5" />} onClick={() => pushToast({ tone: 'info', title: 'Calling customer (Preview)' })}>
              Call
            </Button>
          </div>
        </div>

        <Card padding="sm" className="text-xs space-y-1">
          <div className="font-bold text-slate-900">Drop Instructions</div>
          <p className="text-slate-600">Leave with security if intercom does not connect; verify 4-digit OTP.</p>
        </Card>

        <div className="grid grid-cols-2 gap-2.5">
          <Button size="lg" variant="danger" onClick={() => onNavigate('failed-delivery')}>
            Issue / Failed
          </Button>
          <Button size="lg" variant="success" onClick={() => onNavigate('otp-verify')}>
            Arrived · Verify OTP
          </Button>
        </div>
      </div>
    );
  }

  if (route === 'otp-verify') {
    return (
      <div className="p-4 space-y-5">
        <h1 className="text-lg font-extrabold text-slate-900">Delivery OTP Verification</h1>
        <Card className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <ShieldCheck className="w-4 h-4 text-amber-600" /> Ask Ananya Sharma for the 4-digit handover PIN
          </div>
          <div className="grid grid-cols-4 gap-3">
            {otp.map((d, i) => (
              <input
                key={i}
                maxLength={1}
                value={d}
                onChange={(e) => {
                  const next = [...otp];
                  next[i] = e.target.value.slice(-1);
                  setOtp(next);
                }}
                className="h-16 text-center text-2xl font-mono font-extrabold rounded-xl border-2 border-slate-300 bg-white focus:border-amber-500 focus:outline-none"
              />
            ))}
          </div>
          <Button
            fullWidth
            size="xl"
            variant="success"
            onClick={() => {
              pushToast({ tone: 'success', title: 'OTP matched!' });
              onNavigate('pod');
            }}
          >
            Verify OTP & Capture POD
          </Button>
        </Card>
      </div>
    );
  }

  if (route === 'pod') {
    return (
      <div className="p-4 space-y-5">
        <h1 className="text-lg font-extrabold text-slate-900">Proof of Delivery (POD)</h1>
        <Card className="space-y-4">
          <button
            type="button"
            onClick={() => {
              setPhotoCaptured(true);
              pushToast({ tone: 'success', title: 'Delivery photo captured (Preview)' });
            }}
            className={[
              'w-full h-44 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors',
              photoCaptured ? 'bg-emerald-50 border-emerald-400 text-emerald-800' : 'bg-slate-50 border-slate-300 text-slate-600',
            ].join(' ')}
          >
            {photoCaptured ? <CheckCircle2 className="w-8 h-8 text-emerald-600" /> : <Camera className="w-8 h-8" />}
            <span className="text-xs font-extrabold">
              {photoCaptured ? 'Photo Attached · Doorstep Bag Sealed' : 'Tap to Capture Handover Photo'}
            </span>
          </button>

          <Button
            fullWidth
            size="xl"
            variant="success"
            onClick={() => {
              pushToast({ tone: 'success', title: 'Delivery completed! +$4.80 added to earnings.' });
              onNavigate('dashboard');
            }}
          >
            Complete Delivery
          </Button>
        </Card>
      </div>
    );
  }

  if (route === 'failed-delivery') {
    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center gap-2 text-red-700">
          <AlertTriangle className="w-5 h-5" />
          <h1 className="text-lg font-extrabold">Report Failed Delivery</h1>
        </div>
        <Card className="space-y-3">
          {[
            'Customer phone unreachable after 3 attempts',
            'Incorrect / inaccessible building address',
            'Customer refused delivery at doorstep',
          ].map((r) => (
            <label key={r} className="flex items-center gap-3 p-3.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-900 cursor-pointer">
              <input
                type="radio"
                name="failReason"
                checked={failReason === r}
                onChange={() => setFailReason(r)}
                className="w-4 h-4 accent-red-600"
              />
              {r}
            </label>
          ))}
          <Button
            fullWidth
            size="xl"
            variant="danger"
            onClick={() => {
              pushToast({ tone: 'warning', title: 'Return-to-store task created (Preview)' });
              onNavigate('dashboard');
            }}
          >
            Confirm Failed Delivery
          </Button>
        </Card>
      </div>
    );
  }

  // AVAILABILITY DASHBOARD
  return (
    <div className="p-4 space-y-4">
      <Card className={`border-2 ${isOnline ? 'border-emerald-500 bg-emerald-50/40' : 'border-slate-300 bg-slate-100'}`}>
        <div className="flex items-center justify-between gap-3">
          <div>
            <Badge tone={isOnline ? 'success' : 'neutral'} dot>
              {isOnline ? 'ONLINE · READY' : 'OFFLINE'}
            </Badge>
            <h1 className="text-lg font-extrabold text-slate-900 mt-1.5">Indiranagar Zone</h1>
            <p className="text-xs text-slate-600">High demand · +$1.20 surge bonus active</p>
          </div>
          <Button
            size="lg"
            variant={isOnline ? 'outline' : 'success'}
            onClick={() => onToggleOnline(!isOnline)}
          >
            {isOnline ? 'Go Offline' : 'Go Online'}
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <Card padding="sm" onClick={() => onNavigate('earnings')} hoverable>
          <div className="text-[11px] font-bold text-slate-500 uppercase">Today Earnings</div>
          <div className="text-2xl font-extrabold font-mono text-slate-900 mt-1">$68.40</div>
          <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">11 trips completed</div>
        </Card>
        <Card padding="sm" onClick={() => onNavigate('accepted-deliveries')} hoverable>
          <div className="text-[11px] font-bold text-slate-500 uppercase">Active Task</div>
          <div className="text-2xl font-extrabold font-mono text-amber-600 mt-1">1</div>
          <div className="text-[11px] text-slate-600 font-semibold mt-0.5">#ORD-98412</div>
        </Card>
      </div>

      {/* Simulated Incoming Ping Banner */}
      <Card className="bg-slate-950 text-white border-slate-900 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold text-amber-400 uppercase tracking-wider">Incoming Ping Ready</span>
          <Package className="w-4 h-4 text-amber-400" />
        </div>
        <p className="text-xs text-slate-300">
          Preview the full high-contrast rider dispatch flow from incoming request to OTP & Proof of Delivery.
        </p>
        <Button fullWidth size="lg" rightIcon={<ArrowRight className="w-4 h-4" />} onClick={() => onNavigate('incoming-request')}>
          Simulate Incoming Delivery Request
        </Button>
      </Card>
    </div>
  );
};
