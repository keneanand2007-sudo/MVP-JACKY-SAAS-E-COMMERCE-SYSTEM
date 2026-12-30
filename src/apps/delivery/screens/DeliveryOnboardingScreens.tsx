import React, { useState } from 'react';
import {
  ArrowLeft,
  Bike,
  CheckCircle2,
  FileCheck2,
  HelpCircle,
  Phone,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';
import { Badge, Button, Card, Input, Select, useToast } from '../../../design-system/components';

export type DeliveryOnboardingRoute = 'login' | 'profile-setup' | 'kyc' | 'profile' | 'help';

export const DeliveryOnboardingScreens: React.FC<{
  route: DeliveryOnboardingRoute;
  onNavigate: (r: string) => void;
}> = ({ route, onNavigate }) => {
  const { pushToast } = useToast();
  const [phone, setPhone] = useState('+91 98455 20191');

  if (route === 'login') {
    return (
      <div className="min-h-full bg-slate-950 text-white p-6 flex flex-col justify-between">
        <div className="pt-4 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center">
              <Bike className="w-6 h-6" />
            </div>
            <div>
              <div className="text-base font-extrabold">Quickery Rider</div>
              <div className="text-xs text-slate-400">Partner Dispatch Console</div>
            </div>
          </div>

          <div className="space-y-2 pt-4">
            <h1 className="text-2xl font-extrabold">Rider Sign In</h1>
            <p className="text-xs text-slate-400">
              High-contrast shift interface designed for fast one-handed operation.
            </p>
          </div>

          <div className="space-y-3 bg-white text-slate-900 p-4 rounded-2xl">
            <Input
              label="Registered Mobile Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              leftIcon={<Phone className="w-4 h-4" />}
            />
            <Button
              fullWidth
              size="xl"
              onClick={() => {
                pushToast({ tone: 'success', title: 'Rider verified · Shift ready' });
                onNavigate('dashboard');
              }}
            >
              Sign In to Shift
            </Button>
          </div>
        </div>

        <div className="flex justify-between text-xs text-slate-400 pt-6">
          <button type="button" onClick={() => onNavigate('profile-setup')} className="hover:text-white underline cursor-pointer">
            New rider setup
          </button>
          <button type="button" onClick={() => onNavigate('kyc')} className="hover:text-white underline cursor-pointer">
            Check KYC status
          </button>
        </div>
      </div>
    );
  }

  if (route === 'profile-setup') {
    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-extrabold text-slate-900">Rider Profile Setup</h1>
          <Badge tone="accent">Step 1/2</Badge>
        </div>
        <Card className="space-y-3.5">
          <Input label="Full Name" defaultValue="Karthik Gowda" />
          <Select
            label="Vehicle Type"
            options={[
              { label: 'Electric Scooter (EV)', value: 'ev' },
              { label: 'Motorbike', value: 'bike' },
              { label: 'E-Cycle', value: 'cycle' },
            ]}
          />
          <Input label="Vehicle Registration Plate" defaultValue="KA-01-EV-4421" className="font-mono uppercase" />
          <Select
            label="Preferred Delivery Zone"
            options={[
              { label: 'Indiranagar Core', value: 'indiranagar' },
              { label: 'Koramangala 4th–8th', value: 'koramangala' },
            ]}
          />
          <Button fullWidth size="lg" onClick={() => onNavigate('kyc')}>
            Save & Continue to KYC
          </Button>
        </Card>
      </div>
    );
  }

  if (route === 'kyc') {
    const docs = [
      { title: 'Driving License (Front & Back)', status: 'Verified' },
      { title: 'National ID / Aadhaar', status: 'Verified' },
      { title: 'Vehicle RC & Insurance', status: 'Verified' },
      { title: 'Bank Account Payout Verification', status: 'Verified' },
    ];
    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-extrabold text-slate-900">Rider KYC Verification</h1>
          <Badge tone="success" dot>Approved</Badge>
        </div>
        <div className="space-y-2.5">
          {docs.map((d) => (
            <Card key={d.title} padding="sm" className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="text-xs font-bold text-slate-900">{d.title}</span>
              </div>
              <Badge tone="success">{d.status}</Badge>
            </Card>
          ))}
        </div>
        <Button fullWidth size="lg" onClick={() => onNavigate('dashboard')}>
          Go to Rider Dashboard
        </Button>
      </div>
    );
  }

  if (route === 'help') {
    return (
      <div className="p-4 space-y-4">
        <button type="button" onClick={() => onNavigate('profile')} className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> Rider Help & SOS
        </button>
        <Card className="bg-red-50 border-red-200 space-y-2">
          <div className="flex items-center gap-2 text-sm font-extrabold text-red-900">
            <ShieldAlert className="w-5 h-5 text-red-600" /> Emergency SOS Dispatch
          </div>
          <p className="text-xs text-red-800">24/7 live rider safety desk & accident coverage.</p>
          <Button variant="danger" size="lg" fullWidth onClick={() => pushToast({ tone: 'error', title: 'SOS Hotline Preview Triggered' })}>
            Call Rider Safety Desk
          </Button>
        </Card>
        <div className="space-y-2">
          {['Customer unreachable at drop point', 'Store order delay > 10 mins', 'Vehicle breakdown during active trip'].map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => pushToast({ tone: 'info', title: 'Dispatch ticket previewed', description: q })}
              className="w-full p-3.5 rounded-xl bg-white border border-slate-200 text-left text-xs font-bold text-slate-900 cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Rider Profile
  return (
    <div className="p-4 space-y-4">
      <Card className="flex items-center gap-3.5">
        <div className="w-13 h-13 rounded-2xl bg-slate-950 text-amber-400 font-extrabold text-lg flex items-center justify-center">
          KG
        </div>
        <div>
          <div className="text-base font-extrabold text-slate-900">Karthik Gowda</div>
          <div className="text-xs text-slate-500">EV Scooter · KA-01-EV-4421 · ★ 4.94</div>
        </div>
      </Card>
      <div className="space-y-2">
        {[
          { label: 'KYC & Compliance Documents', icon: <CheckCircle2 className="w-4 h-4" />, to: 'kyc' },
          { label: 'Vehicle & Zone Setup', icon: <UserCheck className="w-4 h-4" />, to: 'profile-setup' },
          { label: 'Earnings & Payout History', icon: <Bike className="w-4 h-4" />, to: 'earnings' },
          { label: 'Help, SOS & Support', icon: <HelpCircle className="w-4 h-4" />, to: 'help' },
          { label: 'Sign Out / Login Preview', icon: <Phone className="w-4 h-4" />, to: 'login' },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onNavigate(item.to)}
            className="w-full p-4 rounded-xl bg-white border border-slate-200 flex items-center gap-3 text-xs font-bold text-slate-900 hover:border-amber-400 cursor-pointer"
          >
            <span className="text-amber-600">{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
