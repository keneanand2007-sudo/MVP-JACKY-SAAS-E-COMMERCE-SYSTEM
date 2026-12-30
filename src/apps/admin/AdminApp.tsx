import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  Bell,
  Bike,
  Building2,
  ClipboardCheck,
  CreditCard,
  FileText,
  KeyRound,
  LayoutDashboard,
  Lock,
  Percent,
  Settings,
  Shield,
  ShieldCheck,
  Store,
  UserCog,
  Users,
} from 'lucide-react';
import { AppShell, NavGroup } from '../../design-system/components';
import { AdminAuthScreen, AdminAuthScreens } from './screens/AdminAuthScreens';
import { AdminOverviewScreens } from './screens/AdminOverviewScreens';
import { AdminDirectoryRoute, AdminDirectoryScreens } from './screens/AdminDirectoryScreens';
import { AdminGovernanceScreens, AdminGovRoute } from './screens/AdminGovernanceScreens';

export const ADMIN_SCREEN_LIST = [
  { id: 'login', label: 'Admin Login' },
  { id: 'mfa', label: 'MFA Verification' },
  { id: 'recovery', label: 'Recovery Code Screen' },
  { id: 'dashboard', label: 'Main Dashboard' },
  { id: 'analytics', label: 'Platform Analytics' },
  { id: 'merchants', label: 'Merchant Management' },
  { id: 'merchant-requests', label: 'Merchant Registration Requests' },
  { id: 'merchant-detail', label: 'Merchant Details & Approval' },
  { id: 'stores', label: 'Store Management' },
  { id: 'store-detail', label: 'Store Details' },
  { id: 'customers', label: 'Customer Management' },
  { id: 'riders', label: 'Delivery Partner Management' },
  { id: 'admin-users', label: 'Admin User Management' },
  { id: 'roles', label: 'Roles and Permissions' },
  { id: 'security', label: 'Security Activity' },
  { id: 'audit-logs', label: 'Audit Logs' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'commissions', label: 'Commission Management' },
  { id: 'plans', label: 'Subscription / Plan Management' },
  { id: 'settings', label: 'Platform Settings' },
  { id: 'profile', label: 'Profile & Account Settings' },
];

export const AdminApp: React.FC<{
  route: string;
  onNavigate: (r: string) => void;
  uiState: 'ready' | 'loading' | 'empty' | 'error';
  onQuickSearch: () => void;
}> = ({ route, onNavigate, uiState, onQuickSearch }) => {
  const activeRoute = route || 'dashboard';

  const navGroups: NavGroup[] = [
    {
      label: 'Overview',
      items: [
        { id: 'dashboard', label: 'Main Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
        { id: 'analytics', label: 'Platform Analytics', icon: <BarChart3 className="w-4 h-4" /> },
      ],
    },
    {
      label: 'Network & Supply',
      items: [
        { id: 'merchants', label: 'Merchants', icon: <Building2 className="w-4 h-4" /> },
        { id: 'merchant-requests', label: 'Registration Requests', icon: <ClipboardCheck className="w-4 h-4" />, badge: 2 },
        { id: 'stores', label: 'Stores', icon: <Store className="w-4 h-4" /> },
        { id: 'customers', label: 'Customers', icon: <Users className="w-4 h-4" /> },
        { id: 'riders', label: 'Delivery Partners', icon: <Bike className="w-4 h-4" /> },
      ],
    },
    {
      label: 'Governance & Security',
      items: [
        { id: 'admin-users', label: 'Admin Users', icon: <UserCog className="w-4 h-4" /> },
        { id: 'roles', label: 'Roles & Permissions', icon: <Shield className="w-4 h-4" /> },
        { id: 'security', label: 'Security Activity', icon: <Activity className="w-4 h-4" /> },
        { id: 'audit-logs', label: 'Audit Logs', icon: <FileText className="w-4 h-4" /> },
      ],
    },
    {
      label: 'Monetization & System',
      items: [
        { id: 'commissions', label: 'Commissions', icon: <Percent className="w-4 h-4" /> },
        { id: 'plans', label: 'Subscription Plans', icon: <CreditCard className="w-4 h-4" /> },
        { id: 'notifications', label: 'Notifications', icon: <Bell className="w-4 h-4" />, badge: 3 },
        { id: 'settings', label: 'Platform Settings', icon: <Settings className="w-4 h-4" /> },
        { id: 'profile', label: 'Profile & Account', icon: <KeyRound className="w-4 h-4" /> },
      ],
    },
    {
      label: 'Auth Preview Screens',
      items: [
        { id: 'login', label: 'Admin Login', icon: <Lock className="w-4 h-4" /> },
        { id: 'mfa', label: 'MFA Verification', icon: <ShieldCheck className="w-4 h-4" /> },
        { id: 'recovery', label: 'Recovery Code', icon: <KeyRound className="w-4 h-4" /> },
      ],
    },
  ];

  if (activeRoute === 'login' || activeRoute === 'mfa' || activeRoute === 'recovery') {
    return (
      <div data-app-theme="admin">
        <AdminAuthScreens
          screen={activeRoute as AdminAuthScreen}
          onNavigate={(next) => onNavigate(next)}
        />
      </div>
    );
  }

  const directoryRoutes: AdminDirectoryRoute[] = [
    'merchants',
    'merchant-requests',
    'merchant-detail',
    'stores',
    'store-detail',
    'customers',
    'riders',
  ];

  const govRoutes: AdminGovRoute[] = [
    'admin-users',
    'roles',
    'security',
    'audit-logs',
    'notifications',
    'commissions',
    'plans',
    'settings',
    'profile',
  ];

  return (
    <div data-app-theme="admin">
      <AppShell
        brandName="Jacky Admin"
        brandSubtitle="Platform Control"
        brandIcon={<ShieldCheck className="w-4 h-4" />}
        navGroups={navGroups}
        activeRoute={activeRoute}
        onNavigate={onNavigate}
        userName="Siddharth Rao"
        userRole="Super Admin"
        unreadNotifications={3}
        onNotificationsClick={() => onNavigate('notifications')}
        onProfileClick={() => onNavigate('profile')}
        onQuickSearch={onQuickSearch}
      >
        {(activeRoute === 'dashboard' || activeRoute === 'analytics') && (
          <AdminOverviewScreens
            mode={activeRoute === 'analytics' ? 'analytics' : 'dashboard'}
            uiState={uiState}
            onNavigate={onNavigate}
          />
        )}
        {directoryRoutes.includes(activeRoute as AdminDirectoryRoute) && (
          <AdminDirectoryScreens
            route={activeRoute as AdminDirectoryRoute}
            uiState={uiState}
            onNavigate={onNavigate}
          />
        )}
        {govRoutes.includes(activeRoute as AdminGovRoute) && (
          <AdminGovernanceScreens
            route={activeRoute as AdminGovRoute}
            uiState={uiState}
          />
        )}
      </AppShell>
    </div>
  );
};
