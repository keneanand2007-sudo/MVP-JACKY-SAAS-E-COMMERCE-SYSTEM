import React from 'react';
import { Banknote, CheckCircle2, Clock, DollarSign } from 'lucide-react';
import { Badge, Button, Card, MiniBarChart, Tabs, useToast } from '../../../design-system/components';

export type DeliveryFinanceRoute = 'history' | 'earnings' | 'payouts';

export const DeliveryFinanceScreens: React.FC<{
  route: DeliveryFinanceRoute;
  onNavigate: (r: string) => void;
}> = ({ route, onNavigate }) => {
  const { pushToast } = useToast();

  if (route === 'history') {
    const trips = [
      { id: '#ORD-98390', store: 'FreshBasket Indiranagar', dist: '2.1 km', pay: '$4.50', time: 'Today 12:48' },
      { id: '#ORD-98374', store: 'Artisan Roast Cafe', dist: '1.8 km', pay: '$4.10', time: 'Today 11:30' },
      { id: '#ORD-98350', store: 'MedSwift HSR', dist: '3.4 km', pay: '$5.80', time: 'Today 10:15' },
    ];
    return (
      <div className="p-4 space-y-4">
        <h1 className="text-lg font-extrabold text-slate-900">Delivery History</h1>
        <div className="space-y-2.5">
          {trips.map((t) => (
            <Card key={t.id} padding="sm" className="flex items-center justify-between">
              <div>
                <div className="text-xs font-mono font-bold text-slate-900">{t.id}</div>
                <div className="text-xs font-semibold text-slate-700">{t.store}</div>
                <div className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                  <Clock className="w-3 h-3" /> {t.time} · {t.dist}
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-extrabold font-mono text-emerald-700">{t.pay}</div>
                <Badge tone="success">Delivered</Badge>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 'payouts') {
    const payouts = [
      { id: 'PAY-441', period: 'Nov 24 – Nov 30', amount: '$485.00', bank: 'SBI •••• 1029', status: 'Settled' },
      { id: 'PAY-429', period: 'Nov 17 – Nov 23', amount: '$442.20', bank: 'SBI •••• 1029', status: 'Settled' },
    ];
    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-extrabold text-slate-900">Payout History</h1>
          <Tabs
            variant="pill"
            activeId="payouts"
            onChange={onNavigate}
            items={[
              { id: 'earnings', label: 'Earnings' },
              { id: 'payouts', label: 'Payouts' },
            ]}
          />
        </div>
        <div className="space-y-2.5">
          {payouts.map((p) => (
            <Card key={p.id} padding="sm" className="flex items-center justify-between">
              <div>
                <div className="text-xs font-mono font-bold text-slate-900">{p.id} · {p.period}</div>
                <div className="text-xs text-slate-500 mt-0.5">{p.bank}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-extrabold font-mono text-slate-900">{p.amount}</div>
                <Badge tone="success">
                  <CheckCircle2 className="w-3 h-3" /> {p.status}
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  // Earnings Dashboard
  const weekBars = [
    { label: 'Mon', value: 58 },
    { label: 'Tue', value: 64 },
    { label: 'Wed', value: 72 },
    { label: 'Thu', value: 69 },
    { label: 'Fri', value: 88 },
    { label: 'Sat', value: 94 },
    { label: 'Sun', value: 40 },
  ];

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-extrabold text-slate-900">Earnings Dashboard</h1>
        <Tabs
          variant="pill"
          activeId="earnings"
          onChange={onNavigate}
          items={[
            { id: 'earnings', label: 'Earnings' },
            { id: 'payouts', label: 'Payouts' },
          ]}
        />
      </div>

      <Card className="bg-slate-950 text-white border-slate-900 space-y-2">
        <div className="text-xs font-bold text-slate-400 uppercase">This Week Balance</div>
        <div className="text-3xl font-extrabold font-mono text-amber-400">$485.00</div>
        <div className="flex items-center justify-between text-xs text-slate-300 pt-2 border-t border-slate-800">
          <span>Base Pay: $390 · Tips & Surge: $95</span>
          <Button
            size="xs"
            leftIcon={<Banknote className="w-3.5 h-3.5" />}
            onClick={() => pushToast({ tone: 'success', title: 'Instant payout requested (Preview)' })}
          >
            Cash Out
          </Button>
        </div>
      </Card>

      <Card>
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
            <DollarSign className="w-3.5 h-3.5 text-amber-600" /> Daily Earnings ($)
          </span>
        </div>
        <MiniBarChart data={weekBars} height={150} />
      </Card>
    </div>
  );
};
