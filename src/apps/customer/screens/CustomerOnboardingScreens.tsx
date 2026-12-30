import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  LocateFixed,
  MapPin,
  Navigation,
  Phone,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { Badge, Button, Input, useToast } from '../../../design-system/components';

export type CustomerOnboardingRoute =
  | 'splash'
  | 'welcome'
  | 'login'
  | 'phone-verify'
  | 'location-permission'
  | 'address-select';

export const CustomerOnboardingScreens: React.FC<{
  route: CustomerOnboardingRoute;
  selectedAddress: string;
  onSelectAddress: (addr: string) => void;
  onNavigate: (r: string) => void;
}> = ({ route, selectedAddress, onSelectAddress, onNavigate }) => {
  const { pushToast } = useToast();
  const [phone, setPhone] = useState('+91 98450 11223');
  const [otp, setOtp] = useState(['6', '2', '4', '9']);

  if (route === 'splash') {
    return (
      <div className="min-h-full bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 text-white p-6 flex flex-col justify-between">
        <div className="flex justify-end">
          <Badge tone="neutral" className="bg-white/20 text-white border-white/30">
            PWA · v2.4
          </Badge>
        </div>
        <div className="my-auto text-center space-y-4">
          <div className="w-20 h-20 rounded-3xl bg-white text-orange-600 mx-auto flex items-center justify-center shadow-xl">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Quickery</h1>
            <p className="text-sm text-orange-50 mt-1">Groceries, bakery & daily essentials in 15 mins</p>
          </div>
        </div>
        <div className="space-y-3">
          <Button
            fullWidth
            size="lg"
            className="bg-white text-orange-700 hover:bg-orange-50 font-bold"
            onClick={() => onNavigate('welcome')}
          >
            Continue to Welcome
          </Button>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="w-full text-center text-xs text-orange-100 hover:text-white underline cursor-pointer"
          >
            Skip onboarding to Home
          </button>
        </div>
      </div>
    );
  }

  if (route === 'welcome') {
    return (
      <div className="min-h-full bg-white p-6 flex flex-col justify-between">
        <div className="space-y-6 pt-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> Hyperlocal Express
          </div>
          <div className="h-52 rounded-2xl bg-gradient-to-br from-orange-50 via-amber-50 to-emerald-50 border border-orange-100 flex items-center justify-center gap-4 text-5xl shadow-inner">
            <span>🥑</span>
            <span>🥖</span>
            <span>☕</span>
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold text-slate-900 leading-tight">
              Neighborhood favorites at your doorstep in minutes.
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Fresh produce, artisan bakeries, and pharmacies around your block — live inventory and real-time rider tracking.
            </p>
          </div>
        </div>
        <div className="space-y-2.5 pt-6">
          <Button fullWidth size="lg" onClick={() => onNavigate('login')} rightIcon={<ArrowRight className="w-4 h-4" />}>
            Get Started
          </Button>
          <Button fullWidth size="md" variant="ghost" onClick={() => onNavigate('home')}>
            Browse as Guest
          </Button>
        </div>
      </div>
    );
  }

  if (route === 'login') {
    return (
      <div className="min-h-full bg-white p-6 flex flex-col justify-between">
        <div className="space-y-6 pt-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Sign in or create account</h1>
            <p className="text-xs text-slate-500 mt-1">We will send a 4-digit verification code via SMS.</p>
          </div>
          <Input
            label="Mobile Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            leftIcon={<Phone className="w-4 h-4" />}
            hint="Standard carrier rates may apply"
          />
          <Button
            fullWidth
            size="lg"
            onClick={() => {
              pushToast({ tone: 'info', title: 'OTP sent (UI Preview)', description: `Code dispatched to ${phone}` });
              onNavigate('phone-verify');
            }}
          >
            Send OTP Code
          </Button>
        </div>
        <p className="text-[11px] text-slate-400 text-center">
          By continuing you agree to Quickery Terms & Privacy Notice.
        </p>
      </div>
    );
  }

  if (route === 'phone-verify') {
    return (
      <div className="min-h-full bg-white p-6 flex flex-col justify-between">
        <div className="space-y-5 pt-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Verify phone number</h1>
            <p className="text-xs text-slate-500 mt-1">Enter the 4-digit OTP sent to {phone}</p>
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
                className="h-14 text-center text-xl font-mono font-bold rounded-xl border border-slate-200 bg-slate-50 focus:border-accent focus:outline-none ring-accent"
              />
            ))}
          </div>
          <Button
            fullWidth
            size="lg"
            onClick={() => {
              pushToast({ tone: 'success', title: 'Phone verified' });
              onNavigate('location-permission');
            }}
          >
            Verify & Continue
          </Button>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('login')}
          className="text-xs text-slate-500 hover:text-slate-900 text-center cursor-pointer"
        >
          Change phone number
        </button>
      </div>
    );
  }

  if (route === 'location-permission') {
    return (
      <div className="min-h-full bg-white p-6 flex flex-col justify-between text-center">
        <div className="my-auto space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-orange-50 text-orange-600 mx-auto flex items-center justify-center">
            <Navigation className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-slate-900">Enable location access</h1>
            <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
              Quickery checks nearby dark stores and delivery riders within 15 minutes of your exact drop pin.
            </p>
          </div>
        </div>
        <div className="space-y-2.5">
          <Button
            fullWidth
            size="lg"
            leftIcon={<LocateFixed className="w-4 h-4" />}
            onClick={() => {
              pushToast({ tone: 'success', title: 'Location pin detected: Indiranagar' });
              onNavigate('home');
            }}
          >
            Allow Current Location
          </Button>
          <Button fullWidth variant="outline" onClick={() => onNavigate('address-select')}>
            Enter Address Manually
          </Button>
        </div>
      </div>
    );
  }

  // Address Selection
  const saved = [
    { label: 'Home', addr: 'Apt 4B, Palm Grove Residency, Indiranagar', tag: 'Default' },
    { label: 'Studio / Work', addr: 'WeWork Galaxy, Residency Road', tag: '18 mins' },
    { label: 'Parents House', addr: '19, 12th Main, Koramangala 4th Block', tag: '22 mins' },
  ];
  return (
    <div className="p-4 space-y-4">
      <div>
        <h1 className="text-lg font-bold text-slate-900">Select Delivery Address</h1>
        <p className="text-xs text-slate-500">Inventory & delivery ETAs adapt to your chosen pin.</p>
      </div>
      <div className="space-y-2.5">
        {saved.map((a) => {
          const active = selectedAddress === a.addr;
          return (
            <button
              key={a.label}
              type="button"
              onClick={() => {
                onSelectAddress(a.addr);
                pushToast({ tone: 'success', title: `Delivering to ${a.label}` });
                onNavigate('home');
              }}
              className={[
                'w-full p-3.5 rounded-xl border text-left flex items-start justify-between gap-3 cursor-pointer transition-all',
                active ? 'bg-orange-50/70 border-orange-400' : 'bg-white border-slate-200 hover:border-slate-300',
              ].join(' ')}
            >
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-bold text-slate-900">{a.label}</div>
                  <div className="text-xs text-slate-600 mt-0.5">{a.addr}</div>
                </div>
              </div>
              {active ? <Check className="w-4 h-4 text-orange-600 shrink-0" /> : <Badge tone="neutral">{a.tag}</Badge>}
            </button>
          );
        })}
      </div>
      <Button fullWidth variant="outline" onClick={() => onNavigate('address-manage')}>
        + Add New Delivery Address
      </Button>
    </div>
  );
};
