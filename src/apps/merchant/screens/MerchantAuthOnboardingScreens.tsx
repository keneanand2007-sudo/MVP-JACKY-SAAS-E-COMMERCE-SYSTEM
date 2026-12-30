import React, { useState } from 'react';
import { ArrowRight, Building2, CheckCircle2, Lock, Mail, MapPin, Store } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  DemoDataTag,
  Input,
  SectionHeader,
  Select,
  useToast,
} from '../../../design-system/components';
import { DEMO_STORES } from '../../../data/demoData';

export type MerchantOnboardingRoute = 'login' | 'onboarding' | 'business-profile' | 'store-select';

export const MerchantAuthOnboardingScreens: React.FC<{
  route: MerchantOnboardingRoute;
  activeStoreId: string;
  onSelectStore: (id: string) => void;
  onNavigate: (r: string) => void;
}> = ({ route, activeStoreId, onSelectStore, onNavigate }) => {
  const { pushToast } = useToast();
  const [step, setStep] = useState(1);

  if (route === 'login') {
    return (
      <div className="min-h-[calc(100vh-2.75rem)] bg-slate-50 flex flex-col justify-center items-center p-4">
        <div className="w-full max-w-md space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-accent text-white flex items-center justify-center">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">Jacky Merchant</div>
                <div className="text-[11px] text-slate-500">Store Operations Portal</div>
              </div>
            </div>
            <DemoDataTag label="Auth UI Preview" />
          </div>

          <Card padding="lg" className="shadow-[var(--shadow-md)] space-y-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900">Merchant Sign In</h1>
              <p className="text-xs text-slate-500 mt-1">
                Manage incoming orders, store availability, catalogue & inventory.
              </p>
            </div>
            <Input label="Business Email" defaultValue="aarav@freshbasket.io" leftIcon={<Mail className="w-4 h-4" />} />
            <Input label="Password" type="password" defaultValue="••••••••••••" leftIcon={<Lock className="w-4 h-4" />} />
            <Button
              fullWidth
              size="lg"
              onClick={() => {
                pushToast({ tone: 'success', title: 'Signed in as FreshBasket Groceries' });
                onNavigate('store-select');
              }}
            >
              Sign In & Select Store
            </Button>
            <div className="flex items-center justify-between text-xs pt-1">
              <button
                type="button"
                onClick={() => onNavigate('onboarding')}
                className="text-accent font-medium hover:underline cursor-pointer"
              >
                New merchant? Start onboarding
              </button>
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                className="text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                Skip to Dashboard
              </button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (route === 'onboarding') {
    const steps = ['Business Info', 'KYC & Tax Docs', 'First Store Setup'];
    return (
      <div className="max-w-3xl mx-auto py-4 space-y-6">
        <SectionHeader
          title="Merchant Onboarding"
          description="Complete your business verification to start receiving hyperlocal orders."
          action={
            <Button variant="outline" size="sm" onClick={() => onNavigate('dashboard')}>
              Exit to Dashboard
            </Button>
          }
        />

        <div className="grid grid-cols-3 gap-2">
          {steps.map((label, idx) => {
            const num = idx + 1;
            const active = step === num;
            const done = step > num;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setStep(num)}
                className={[
                  'p-3 rounded-xl border text-left transition-all cursor-pointer',
                  active
                    ? 'bg-accent-soft border-accent text-slate-900'
                    : done
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-white border-slate-200 text-slate-500',
                ].join(' ')}
              >
                <div className="text-[11px] font-mono font-semibold">Step 0{num}</div>
                <div className="text-xs font-bold mt-0.5 flex items-center gap-1.5">
                  {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                  {label}
                </div>
              </button>
            );
          })}
        </div>

        <Card padding="lg" className="space-y-4">
          {step === 1 && (
            <>
              <h2 className="text-base font-bold text-slate-900">1. Legal Business Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Legal Entity Name" defaultValue="FreshBasket Retail Pvt. Ltd." />
                <Input label="Brand Display Name" defaultValue="FreshBasket Groceries" />
                <Select
                  label="Primary Commerce Vertical"
                  options={[
                    { label: 'Grocery & Daily Essentials', value: 'grocery' },
                    { label: 'Cafe & Bakery', value: 'bakery' },
                    { label: 'Pharmacy', value: 'pharmacy' },
                  ]}
                />
                <Input label="Support Phone" defaultValue="+91 98450 22110" />
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <h2 className="text-base font-bold text-slate-900">2. KYC & Regulatory Certificates</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Tax / GST Registration ID" defaultValue="29ABCDE1234F1Z5" className="font-mono" />
                <Input label="FSSAI / Trade License No." defaultValue="11223344556677" className="font-mono" />
              </div>
              <div className="p-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-center text-xs text-slate-600">
                Verification documents uploaded (Preview): <span className="font-mono font-semibold">gst_cert_2026.pdf</span> · <span className="font-mono font-semibold">bank_cheque.png</span>
              </div>
            </>
          )}
          {step === 3 && (
            <>
              <h2 className="text-base font-bold text-slate-900">3. First Flagship Store</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input label="Store Branch Name" defaultValue="FreshBasket — Indiranagar 100ft" />
                <Input label="Delivery Radius (km)" defaultValue="4.5" />
                <Input label="Street Address" defaultValue="412, 100 Feet Road, Indiranagar" className="sm:col-span-2" />
              </div>
            </>
          )}

          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <Button
              variant="outline"
              size="sm"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
            >
              Previous
            </Button>
            {step < 3 ? (
              <Button size="sm" onClick={() => setStep((s) => s + 1)} rightIcon={<ArrowRight className="w-3.5 h-3.5" />}>
                Save & Continue
              </Button>
            ) : (
              <Button
                size="sm"
                onClick={() => {
                  pushToast({ tone: 'success', title: 'Onboarding submitted for review' });
                  onNavigate('store-select');
                }}
              >
                Complete Onboarding
              </Button>
            )}
          </div>
        </Card>
      </div>
    );
  }

  if (route === 'business-profile') {
    return (
      <div className="space-y-5 max-w-3xl">
        <SectionHeader
          title="Business Profile"
          description="Organization-level entity, banking payout account, and brand identity."
          badge={<Badge tone="success" dot>KYC Verified</Badge>}
        />
        <Card className="space-y-4">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="w-12 h-12 rounded-xl bg-accent-soft text-accent flex items-center justify-center">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">FreshBasket Groceries</h2>
              <p className="text-xs text-slate-500">Merchant ID: MRC-101 · Enterprise Plan</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Legal Entity" defaultValue="FreshBasket Retail Pvt. Ltd." />
            <Input label="Primary Owner" defaultValue="Aarav Mehta" />
            <Input label="Settlement Bank Account" defaultValue="HDFC •••• 8841" className="font-mono" />
            <Input label="Tax Registration" defaultValue="29ABCDE1234F1Z5" className="font-mono" />
          </div>
          <div className="flex justify-end">
            <Button size="sm" onClick={() => pushToast({ tone: 'success', title: 'Business profile saved (Preview)' })}>
              Save Changes
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  // Store Selection
  const merchantStores = DEMO_STORES.slice(0, 4);
  return (
    <div className="space-y-5">
      <SectionHeader
        title="Store Selection"
        description="Switch active store workspace to manage live orders, staff shifts, and stock."
        action={
          <Button size="sm" onClick={() => onNavigate('branches')}>
            Manage All Branches
          </Button>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {merchantStores.map((s) => {
          const isSelected = s.id === activeStoreId;
          return (
            <Card
              key={s.id}
              hoverable
              onClick={() => {
                onSelectStore(s.id);
                pushToast({ tone: 'info', title: `Switched workspace to ${s.name}` });
                onNavigate('dashboard');
              }}
              className={isSelected ? 'border-accent ring-1 ring-emerald-200' : ''}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-slate-900">{s.name}</h3>
                    {isSelected && <Badge tone="accent">Active Workspace</Badge>}
                  </div>
                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {s.address}
                  </p>
                </div>
                <Badge tone={s.status === 'Open' ? 'success' : 'warning'} dot>{s.status}</Badge>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 tabular-nums">
                <span>{s.ordersToday} orders today</span>
                <span className="font-semibold text-slate-900">${s.revenueToday.toLocaleString()}</span>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
