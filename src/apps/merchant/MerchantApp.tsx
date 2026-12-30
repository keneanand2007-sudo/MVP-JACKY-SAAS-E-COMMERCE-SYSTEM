import React, { useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  Bell,
  Building2,
  ClipboardList,
  Clock,
  DollarSign,
  FolderTree,
  GitBranch,
  History,
  Layers,
  LayoutDashboard,
  Lock,
  MailPlus,
  PackageCheck,
  Percent,
  PlusCircle,
  Power,
  Settings,
  Shield,
  ShoppingBag,
  Sliders,
  Store,
  Tag,
  Users,
  XCircle,
} from 'lucide-react';
import { AppShell, Badge, NavGroup } from '../../design-system/components';
import { DEMO_STORES } from '../../data/demoData';
import { MerchantAuthOnboardingScreens, MerchantOnboardingRoute } from './screens/MerchantAuthOnboardingScreens';
import { MerchantOperationsScreens, MerchantOpsRoute } from './screens/MerchantOperationsScreens';
import { MerchantCatalogInventoryScreens, MerchantCatalogRoute } from './screens/MerchantCatalogInventoryScreens';
import { MerchantStoreTeamFinanceScreens, MerchantStoreTeamRoute } from './screens/MerchantStoreTeamFinanceScreens';

export const MERCHANT_SCREEN_LIST = [
  { id: 'login', label: 'Merchant Login' },
  { id: 'onboarding', label: 'Onboarding' },
  { id: 'business-profile', label: 'Business Profile' },
  { id: 'store-select', label: 'Store Selection' },
  { id: 'dashboard', label: 'Store Dashboard' },
  { id: 'store-profile', label: 'Store Profile' },
  { id: 'store-timings', label: 'Store Timings' },
  { id: 'operating-status', label: 'Store Operating Status' },
  { id: 'branches', label: 'Branch Management' },
  { id: 'employees', label: 'Employee Management' },
  { id: 'invitations', label: 'Employee Invitations' },
  { id: 'roles', label: 'Roles & Store Assignments' },
  { id: 'catalogue', label: 'Product Catalogue' },
  { id: 'product-create', label: 'Product Creation' },
  { id: 'product-edit', label: 'Product Editing' },
  { id: 'categories', label: 'Categories' },
  { id: 'variants', label: 'Product Variants' },
  { id: 'addons', label: 'Add-ons' },
  { id: 'inventory', label: 'Inventory Dashboard' },
  { id: 'stock-adjust', label: 'Stock Adjustment' },
  { id: 'low-stock', label: 'Low Stock' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'discounts', label: 'Discounts' },
  { id: 'orders-incoming', label: 'Incoming Orders' },
  { id: 'order-detail', label: 'Order Details' },
  { id: 'order-prep', label: 'Order Preparation' },
  { id: 'orders-history', label: 'Order History' },
  { id: 'cancellations', label: 'Cancellations' },
  { id: 'earnings', label: 'Earnings' },
  { id: 'reports', label: 'Reports' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'settings', label: 'Store Settings' },
];

export const MerchantApp: React.FC<{
  route: string;
  onNavigate: (r: string) => void;
  uiState: 'ready' | 'loading' | 'empty' | 'error';
  onQuickSearch: () => void;
}> = ({ route, onNavigate, uiState, onQuickSearch }) => {
  const activeRoute = route || 'dashboard';
  const [activeStoreId, setActiveStoreId] = useState('STR-201');
  const [storeOnline, setStoreOnline] = useState(true);

  const activeStore = DEMO_STORES.find((s) => s.id === activeStoreId) || DEMO_STORES[0];

  const navGroups: NavGroup[] = [
    {
      label: 'Operations',
      items: [
        { id: 'dashboard', label: 'Store Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
        { id: 'orders-incoming', label: 'Incoming Orders', icon: <ShoppingBag className="w-4 h-4" />, badge: 3 },
        { id: 'order-prep', label: 'Order Preparation', icon: <ClipboardList className="w-4 h-4" /> },
        { id: 'orders-history', label: 'Order History', icon: <History className="w-4 h-4" /> },
        { id: 'cancellations', label: 'Cancellations', icon: <XCircle className="w-4 h-4" /> },
      ],
    },
    {
      label: 'Catalogue & Inventory',
      items: [
        { id: 'catalogue', label: 'Product Catalogue', icon: <PackageCheck className="w-4 h-4" /> },
        { id: 'product-create', label: 'Create Product', icon: <PlusCircle className="w-4 h-4" /> },
        { id: 'categories', label: 'Categories', icon: <FolderTree className="w-4 h-4" /> },
        { id: 'variants', label: 'Variants & Add-ons', icon: <Layers className="w-4 h-4" /> },
        { id: 'inventory', label: 'Inventory Dashboard', icon: <Sliders className="w-4 h-4" /> },
        { id: 'low-stock', label: 'Low Stock Alerts', icon: <AlertTriangle className="w-4 h-4" />, badge: 3 },
        { id: 'pricing', label: 'Pricing & Discounts', icon: <Tag className="w-4 h-4" /> },
      ],
    },
    {
      label: 'Store & Team',
      items: [
        { id: 'store-select', label: 'Switch Store', icon: <Store className="w-4 h-4" /> },
        { id: 'store-profile', label: 'Store Profile', icon: <Building2 className="w-4 h-4" /> },
        { id: 'store-timings', label: 'Store Timings', icon: <Clock className="w-4 h-4" /> },
        { id: 'operating-status', label: 'Operating Status', icon: <Power className="w-4 h-4" /> },
        { id: 'branches', label: 'Branch Management', icon: <GitBranch className="w-4 h-4" /> },
        { id: 'employees', label: 'Employees & Roles', icon: <Users className="w-4 h-4" /> },
      ],
    },
    {
      label: 'Finance & System',
      items: [
        { id: 'earnings', label: 'Earnings', icon: <DollarSign className="w-4 h-4" /> },
        { id: 'reports', label: 'Reports', icon: <BarChart3 className="w-4 h-4" /> },
        { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" />, badge: 3 },
        { id: 'settings', label: 'Store Settings', icon: <Settings className="w-4 h-4" /> },
        { id: 'business-profile', label: 'Business Profile', icon: <Shield className="w-4 h-4" /> },
        { id: 'onboarding', label: 'Onboarding Flow', icon: <Percent className="w-4 h-4" /> },
        { id: 'login', label: 'Merchant Login', icon: <Lock className="w-4 h-4" /> },
      ],
    },
  ];

  if (activeRoute === 'login') {
    return (
      <div data-app-theme="merchant">
        <MerchantAuthOnboardingScreens
          route="login"
          activeStoreId={activeStoreId}
          onSelectStore={setActiveStoreId}
          onNavigate={onNavigate}
        />
      </div>
    );
  }

  const onboardingRoutes: MerchantOnboardingRoute[] = ['login', 'onboarding', 'business-profile', 'store-select'];
  const opsRoutes: MerchantOpsRoute[] = [
    'dashboard',
    'orders-incoming',
    'order-detail',
    'order-prep',
    'orders-history',
    'cancellations',
  ];
  const catalogRoutes: MerchantCatalogRoute[] = [
    'catalogue',
    'product-create',
    'product-edit',
    'categories',
    'variants',
    'addons',
    'inventory',
    'stock-adjust',
    'low-stock',
    'pricing',
    'discounts',
  ];
  const storeTeamRoutes: MerchantStoreTeamRoute[] = [
    'store-profile',
    'store-timings',
    'operating-status',
    'branches',
    'employees',
    'invitations',
    'roles',
    'earnings',
    'reports',
    'notifications',
    'settings',
  ];

  return (
    <div data-app-theme="merchant">
      <AppShell
        brandName="Jacky Merchant"
        brandSubtitle={activeStore.name.split('—')[1]?.trim() || activeStore.city}
        brandIcon={<Store className="w-4 h-4" />}
        navGroups={navGroups}
        activeRoute={activeRoute}
        onNavigate={onNavigate}
        userName="Aarav Mehta"
        userRole="FreshBasket Owner"
        unreadNotifications={3}
        onNotificationsClick={() => onNavigate('notifications')}
        onProfileClick={() => onNavigate('business-profile')}
        onQuickSearch={onQuickSearch}
        topBarExtra={
          <button
            type="button"
            onClick={() => onNavigate('operating-status')}
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-slate-200 bg-white text-xs font-medium hover:bg-slate-50 cursor-pointer"
          >
            <Badge tone={storeOnline ? 'success' : 'error'} dot>
              {storeOnline ? 'Store Open' : 'Paused'}
            </Badge>
          </button>
        }
      >
        {onboardingRoutes.includes(activeRoute as MerchantOnboardingRoute) && (
          <MerchantAuthOnboardingScreens
            route={activeRoute as MerchantOnboardingRoute}
            activeStoreId={activeStoreId}
            onSelectStore={setActiveStoreId}
            onNavigate={onNavigate}
          />
        )}
        {opsRoutes.includes(activeRoute as MerchantOpsRoute) && (
          <MerchantOperationsScreens
            route={activeRoute as MerchantOpsRoute}
            storeOnline={storeOnline}
            onToggleStoreOnline={setStoreOnline}
            uiState={uiState}
            onNavigate={onNavigate}
          />
        )}
        {catalogRoutes.includes(activeRoute as MerchantCatalogRoute) && (
          <MerchantCatalogInventoryScreens
            route={activeRoute as MerchantCatalogRoute}
            uiState={uiState}
            onNavigate={onNavigate}
          />
        )}
        {storeTeamRoutes.includes(activeRoute as MerchantStoreTeamRoute) && (
          <MerchantStoreTeamFinanceScreens
            route={activeRoute as MerchantStoreTeamRoute}
            storeOnline={storeOnline}
            onToggleStoreOnline={setStoreOnline}
            uiState={uiState}
            onNavigate={onNavigate}
          />
        )}
      </AppShell>
    </div>
  );
};
