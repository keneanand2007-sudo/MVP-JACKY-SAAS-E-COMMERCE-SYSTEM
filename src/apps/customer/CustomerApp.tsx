import React, { useState } from 'react';
import { Compass, Home, Search, ShoppingBag, ShoppingCart, User } from 'lucide-react';
import { PhoneFrame, useToast, ViewportMode } from '../../design-system/components';
import { DEMO_PRODUCTS, ProductItem } from '../../data/demoData';
import { CustomerOnboardingRoute, CustomerOnboardingScreens } from './screens/CustomerOnboardingScreens';
import { CustomerDiscoveryRoute, CustomerDiscoveryScreens } from './screens/CustomerDiscoveryScreens';
import { CartItem, CustomerCartOrderScreens, CustomerPostRoute } from './screens/CustomerCartOrderScreens';

export const CUSTOMER_SCREEN_LIST = [
  { id: 'splash', label: 'Splash Screen' },
  { id: 'welcome', label: 'Welcome Screen' },
  { id: 'login', label: 'Login' },
  { id: 'phone-verify', label: 'Phone Verification UI' },
  { id: 'location-permission', label: 'Location Permission' },
  { id: 'address-select', label: 'Address Selection' },
  { id: 'home', label: 'Home Screen' },
  { id: 'store-discovery', label: 'Store Discovery' },
  { id: 'category-browse', label: 'Category Browsing' },
  { id: 'search', label: 'Search' },
  { id: 'search-results', label: 'Search Results' },
  { id: 'filters', label: 'Filters' },
  { id: 'store-detail', label: 'Store Details' },
  { id: 'product-listing', label: 'Product Listing' },
  { id: 'product-detail', label: 'Product Details' },
  { id: 'product-variants', label: 'Product Variants' },
  { id: 'product-addons', label: 'Add-ons' },
  { id: 'cart', label: 'Cart' },
  { id: 'address-manage', label: 'Address Management' },
  { id: 'checkout', label: 'Checkout' },
  { id: 'payment-select', label: 'Payment Selection' },
  { id: 'order-confirm', label: 'Order Confirmation' },
  { id: 'order-tracking', label: 'Live Order Tracking' },
  { id: 'orders', label: 'Order History' },
  { id: 'order-detail', label: 'Order Details' },
  { id: 'order-cancel', label: 'Cancellation UI' },
  { id: 'refund-status', label: 'Refund Status' },
  { id: 'wishlist', label: 'Wishlist (Scope)' },
  { id: 'profile', label: 'Profile' },
  { id: 'settings', label: 'Settings' },
  { id: 'help', label: 'Help and Support' },
];

export const CustomerApp: React.FC<{
  route: string;
  onNavigate: (r: string) => void;
  uiState: 'ready' | 'loading' | 'empty' | 'error';
}> = ({ route, onNavigate, uiState }) => {
  const { pushToast } = useToast();
  const activeRoute = route || 'home';
  const [viewportMode, setViewportMode] = useState<ViewportMode>('mobile');
  const [selectedAddress, setSelectedAddress] = useState('Apt 4B, Palm Grove Residency, Indiranagar');
  const [wishlistIds, setWishlistIds] = useState<string[]>(['PRD-01', 'PRD-04']);
  const [cart, setCart] = useState<CartItem[]>([
    { product: DEMO_PRODUCTS[0], qty: 2, variantLabel: 'Pack of 2 (320g)', unitPrice: 6.5 },
    { product: DEMO_PRODUCTS[2], qty: 1, variantLabel: '1 Litre Bottle', unitPrice: 3.4 },
  ]);

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleAddToCart = (
    product: ProductItem,
    variantLabel?: string,
    addonLabels?: string[],
    priceOverride?: number
  ) => {
    setCart((prev) => [
      ...prev,
      {
        product,
        qty: 1,
        variantLabel: variantLabel || product.variants[0]?.label,
        addonLabels,
        unitPrice: priceOverride ?? product.price,
      },
    ]);
    pushToast({ tone: 'success', title: `Added ${product.name} to cart` });
  };

  const handleUpdateQty = (idx: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, i) => (i === idx ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const onboardingRoutes: CustomerOnboardingRoute[] = [
    'splash',
    'welcome',
    'login',
    'phone-verify',
    'location-permission',
    'address-select',
  ];
  const discoveryRoutes: CustomerDiscoveryRoute[] = [
    'home',
    'store-discovery',
    'category-browse',
    'search',
    'search-results',
    'filters',
    'store-detail',
    'product-listing',
    'product-detail',
    'product-variants',
    'product-addons',
  ];
  const postRoutes: CustomerPostRoute[] = [
    'cart',
    'address-manage',
    'checkout',
    'payment-select',
    'order-confirm',
    'order-tracking',
    'orders',
    'order-detail',
    'order-cancel',
    'refund-status',
    'wishlist',
    'profile',
    'settings',
    'help',
  ];

  const hideBottomNav = ['splash', 'welcome', 'login', 'phone-verify', 'location-permission', 'product-detail', 'order-confirm'].includes(activeRoute);
  const cartCount = cart.reduce((s, c) => s + c.qty, 0);

  const bottomNav = !hideBottomNav ? (
    <div className="h-15 bg-white border-t border-slate-200 px-2 flex items-center justify-around">
      {[
        { id: 'home', label: 'Home', icon: <Home className="w-4 h-4" /> },
        { id: 'store-discovery', label: 'Stores', icon: <Compass className="w-4 h-4" /> },
        { id: 'search', label: 'Search', icon: <Search className="w-4 h-4" /> },
        { id: 'cart', label: `Cart${cartCount ? ` (${cartCount})` : ''}`, icon: <ShoppingCart className="w-4 h-4" /> },
        { id: 'orders', label: 'Orders', icon: <ShoppingBag className="w-4 h-4" /> },
        { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
      ].map((tab) => {
        const active = tab.id === activeRoute;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onNavigate(tab.id)}
            className={[
              'flex flex-col items-center justify-center gap-0.5 px-2 py-1 rounded-xl text-[10px] font-semibold cursor-pointer transition-colors',
              active ? 'text-orange-600' : 'text-slate-500 hover:text-slate-800',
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
    <div data-app-theme="customer">
      <PhoneFrame
        mode={viewportMode}
        onModeChange={setViewportMode}
        title="Quickery Customer App"
        subtitle="Mobile-first PWA · 31 Screens"
        bottomNav={bottomNav}
      >
        {onboardingRoutes.includes(activeRoute as CustomerOnboardingRoute) && (
          <CustomerOnboardingScreens
            route={activeRoute as CustomerOnboardingRoute}
            selectedAddress={selectedAddress}
            onSelectAddress={setSelectedAddress}
            onNavigate={onNavigate}
          />
        )}
        {discoveryRoutes.includes(activeRoute as CustomerDiscoveryRoute) && (
          <CustomerDiscoveryScreens
            route={activeRoute as CustomerDiscoveryRoute}
            selectedAddress={selectedAddress}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            uiState={uiState}
            onNavigate={onNavigate}
          />
        )}
        {postRoutes.includes(activeRoute as CustomerPostRoute) && (
          <CustomerCartOrderScreens
            route={activeRoute as CustomerPostRoute}
            cart={cart}
            onUpdateQty={handleUpdateQty}
            onClearCart={() => setCart([])}
            selectedAddress={selectedAddress}
            onSelectAddress={setSelectedAddress}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onNavigate={onNavigate}
          />
        )}
      </PhoneFrame>
    </div>
  );
};
