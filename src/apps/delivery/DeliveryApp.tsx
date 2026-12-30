import React, { useState } from 'react';
import { Bike, ClipboardList, DollarSign, Navigation, Sun, User } from 'lucide-react';
import { PhoneFrame, ViewportMode } from '../../design-system/components';
import { DeliveryOnboardingRoute, DeliveryOnboardingScreens } from './screens/DeliveryOnboardingScreens';
import { DeliveryDispatchRoute, DeliveryDispatchScreens } from './screens/DeliveryDispatchScreens';
import { DeliveryFinanceRoute, DeliveryFinanceScreens } from './screens/DeliveryFinanceScreens';

export const DELIVERY_SCREEN_LIST = [
  { id: 'login', label: 'Rider Login' },
  { id: 'profile-setup', label: 'Profile Setup' },
  { id: 'kyc', label: 'KYC' },
  { id: 'dashboard', label: 'Availability Dashboard' },
  { id: 'availability-toggle', label: 'Online / Offline Toggle' },
  { id: 'incoming-request', label: 'Incoming Delivery Request' },
  { id: 'assignment-detail', label: 'Assignment Details' },
  { id: 'accepted-deliveries', label: 'Accepted Deliveries' },
  { id: 'pickup-detail', label: 'Pickup Details' },
  { id: 'pickup-verify', label: 'Pickup Verification' },
  { id: 'navigation', label: 'Navigation / Route Screen' },
  { id: 'customer-delivery', label: 'Customer Delivery Details' },
  { id: 'otp-verify', label: 'Delivery OTP Verification' },
  { id: 'pod', label: 'Proof of Delivery' },
  { id: 'failed-delivery', label: 'Failed Delivery' },
  { id: 'history', label: 'Delivery History' },
  { id: 'earnings', label: 'Earnings Dashboard' },
  { id: 'payouts', label: 'Payout History' },
  { id: 'profile', label: 'Rider Profile' },
  { id: 'help', label: 'Help and Support' },
];

export const DeliveryApp: React.FC<{
  route: string;
  onNavigate: (r: string) => void;
}> = ({ route, onNavigate }) => {
  const activeRoute = route || 'dashboard';
  const [viewportMode, setViewportMode] = useState<ViewportMode>('mobile');
  const [isOnline, setIsOnline] = useState(true);
  const [sunlightMode, setSunlightMode] = useState(true);

  const onboardingRoutes: DeliveryOnboardingRoute[] = ['login', 'profile-setup', 'kyc', 'profile', 'help'];
  const dispatchRoutes: DeliveryDispatchRoute[] = [
    'dashboard',
    'availability-toggle',
    'incoming-request',
    'assignment-detail',
    'accepted-deliveries',
    'pickup-detail',
    'pickup-verify',
    'navigation',
    'customer-delivery',
    'otp-verify',
    'pod',
    'failed-delivery',
  ];
  const financeRoutes: DeliveryFinanceRoute[] = ['history', 'earnings', 'payouts'];

  const hideBottomNav = ['login', 'incoming-request'].includes(activeRoute);

  const bottomNav = !hideBottomNav ? (
    <div className="h-16 bg-white border-t-2 border-slate-200 px-2 flex items-center justify-around">
      {[
        { id: 'dashboard', label: 'Shift', icon: <Bike className="w-5 h-5" /> },
        { id: 'accepted-deliveries', label: 'Active', icon: <Navigation className="w-5 h-5" /> },
        { id: 'history', label: 'History', icon: <ClipboardList className="w-5 h-5" /> },
        { id: 'earnings', label: 'Earnings', icon: <DollarSign className="w-5 h-5" /> },
        { id: 'profile', label: 'Rider', icon: <User className="w-5 h-5" /> },
      ].map((tab) => {
        const active = tab.id === activeRoute;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onNavigate(tab.id)}
            className={[
              'min-w-[56px] h-12 flex flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-extrabold cursor-pointer',
              active ? 'text-amber-700 bg-amber-50' : 'text-slate-600 hover:text-slate-900',
            ].join(' ')}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  ) : undefined;

  return (
    <div data-app-theme="delivery">
      <PhoneFrame
        mode={viewportMode}
        onModeChange={setViewportMode}
        title="Quickery Delivery App"
        subtitle="Rider Operations · Outdoor High-Contrast · 20 Screens"
        highContrast={sunlightMode}
        extraControls={
          <button
            type="button"
            onClick={() => setSunlightMode((s) => !s)}
            className={[
              'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-semibold cursor-pointer',
              sunlightMode
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : 'bg-white border-slate-200 text-slate-600',
            ].join(' ')}
          >
            <Sun className="w-3.5 h-3.5" />
            Outdoor Contrast: {sunlightMode ? 'ON' : 'OFF'}
          </button>
        }
        bottomNav={bottomNav}
      >
        {onboardingRoutes.includes(activeRoute as DeliveryOnboardingRoute) && (
          <DeliveryOnboardingScreens
            route={activeRoute as DeliveryOnboardingRoute}
            onNavigate={onNavigate}
          />
        )}
        {dispatchRoutes.includes(activeRoute as DeliveryDispatchRoute) && (
          <DeliveryDispatchScreens
            route={activeRoute as DeliveryDispatchRoute}
            isOnline={isOnline}
            onToggleOnline={setIsOnline}
            onNavigate={onNavigate}
          />
        )}
        {financeRoutes.includes(activeRoute as DeliveryFinanceRoute) && (
          <DeliveryFinanceScreens
            route={activeRoute as DeliveryFinanceRoute}
            onNavigate={onNavigate}
          />
        )}
      </PhoneFrame>
    </div>
  );
};
