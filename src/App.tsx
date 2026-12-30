import React, { useEffect, useState } from 'react';
import { ToastProvider } from './design-system/components';
import { AppId, DesignSystemShowcase } from './design-system/DesignSystemShowcase';
import { AdminApp } from './apps/admin/AdminApp';
import { MerchantApp } from './apps/merchant/MerchantApp';
import { CustomerApp } from './apps/customer/CustomerApp';
import { DeliveryApp } from './apps/delivery/DeliveryApp';
import { EcosystemSwitcher, UiSimState } from './components/EcosystemSwitcher';

const DEFAULT_ROUTES: Record<AppId, string> = {
  'design-system': 'tokens',
  admin: 'dashboard',
  merchant: 'dashboard',
  customer: 'home',
  delivery: 'dashboard',
};

function parseHash(): { app: AppId; route: string } {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return { app: 'design-system', route: 'tokens' };
  const [appPart, routePart] = raw.split('/');
  if (appPart === 'admin' || appPart === 'merchant' || appPart === 'customer' || appPart === 'delivery' || appPart === 'design-system') {
    return { app: appPart, route: routePart || DEFAULT_ROUTES[appPart] };
  }
  return { app: 'design-system', route: 'tokens' };
}

export function App() {
  const initial = parseHash();
  const [activeApp, setActiveApp] = useState<AppId>(initial.app);
  const [routes, setRoutes] = useState<Record<AppId, string>>({
    ...DEFAULT_ROUTES,
    [initial.app]: initial.route,
  });
  const [uiState, setUiState] = useState<UiSimState>('ready');
  const [paletteOpen, setPaletteOpen] = useState(false);

  const navigate = (app: AppId, route?: string) => {
    const nextRoute = route || routes[app] || DEFAULT_ROUTES[app];
    setActiveApp(app);
    setRoutes((prev) => ({ ...prev, [app]: nextRoute }));
    setUiState('ready');
    window.location.hash = app === 'design-system' ? '#design-system' : `#${app}/${nextRoute}`;
  };

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setActiveApp(parsed.app);
      setRoutes((prev) => ({ ...prev, [parsed.app]: parsed.route }));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <ToastProvider>
      <div className="min-h-screen flex flex-col">
        <EcosystemSwitcher
          activeApp={activeApp}
          activeRoute={routes[activeApp]}
          uiState={uiState}
          onUiStateChange={setUiState}
          onSwitch={navigate}
          paletteOpen={paletteOpen}
          onPaletteOpenChange={setPaletteOpen}
        />

        {activeApp === 'design-system' && (
          <DesignSystemShowcase onLaunchApp={(app) => navigate(app)} />
        )}

        {activeApp === 'admin' && (
          <AdminApp
            route={routes.admin}
            onNavigate={(r) => navigate('admin', r)}
            uiState={uiState}
            onQuickSearch={() => setPaletteOpen(true)}
          />
        )}

        {activeApp === 'merchant' && (
          <MerchantApp
            route={routes.merchant}
            onNavigate={(r) => navigate('merchant', r)}
            uiState={uiState}
            onQuickSearch={() => setPaletteOpen(true)}
          />
        )}

        {activeApp === 'customer' && (
          <CustomerApp
            route={routes.customer}
            onNavigate={(r) => navigate('customer', r)}
            uiState={uiState}
          />
        )}

        {activeApp === 'delivery' && (
          <DeliveryApp
            route={routes.delivery}
            onNavigate={(r) => navigate('delivery', r)}
          />
        )}
      </div>
    </ToastProvider>
  );
}

export default App;
