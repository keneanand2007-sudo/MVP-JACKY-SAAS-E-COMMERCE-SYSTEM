import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  Clock,
  Heart,
  MapPin,
  Plus,
  Search,
  SlidersHorizontal,
  Star,
  Store,
  Tag,
} from 'lucide-react';
import {
  Badge,
  Button,
  EmptyState,
  ErrorState,
  LoadingSkeleton,
  SearchInput,
  useToast,
} from '../../../design-system/components';
import { DEMO_PRODUCTS, DEMO_STORES, ProductItem, StoreRecord } from '../../../data/demoData';

export type CustomerDiscoveryRoute =
  | 'home'
  | 'store-discovery'
  | 'category-browse'
  | 'search'
  | 'search-results'
  | 'filters'
  | 'store-detail'
  | 'product-listing'
  | 'product-detail'
  | 'product-variants'
  | 'product-addons';

export const CustomerDiscoveryScreens: React.FC<{
  route: CustomerDiscoveryRoute;
  selectedAddress: string;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: ProductItem, variantLabel?: string, addonLabels?: string[], priceOverride?: number) => void;
  uiState: 'ready' | 'loading' | 'empty' | 'error';
  onNavigate: (r: string) => void;
}> = ({
  route,
  selectedAddress,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  uiState,
  onNavigate,
}) => {
  const { pushToast } = useToast();
  const [searchQuery, setSearchQuery] = useState('Avocado');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStore, setSelectedStore] = useState<StoreRecord>(DEMO_STORES[0]);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem>(DEMO_PRODUCTS[0]);
  const [selectedVariantId, setSelectedVariantId] = useState(DEMO_PRODUCTS[0].variants[0].id);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [filterMaxEta, setFilterMaxEta] = useState(15);
  const [filterInStockOnly, setFilterInStockOnly] = useState(true);

  const categories = [
    { name: 'All', emoji: '✨' },
    { name: 'Fresh Produce', emoji: '🥑' },
    { name: 'Bakery & Breads', emoji: '🥐' },
    { name: 'Dairy & Eggs', emoji: '🥛' },
    { name: 'Beverages', emoji: '☕' },
  ];

  const openProduct = (p: ProductItem, targetRoute: CustomerDiscoveryRoute = 'product-detail') => {
    setSelectedProduct(p);
    setSelectedVariantId(p.variants[0]?.id || '');
    setSelectedAddonIds([]);
    onNavigate(targetRoute);
  };

  if (uiState === 'loading') {
    return (
      <div className="p-4 space-y-4">
        <LoadingSkeleton rows={4} variant="cards" />
      </div>
    );
  }
  if (uiState === 'error') {
    return (
      <div className="p-4">
        <ErrorState
          title="Storefront temporarily unavailable"
          description="Simulated network error preview for Quickery Customer."
          onRetry={() => pushToast({ tone: 'info', title: 'Retrying storefront feed' })}
        />
      </div>
    );
  }
  if (uiState === 'empty') {
    return (
      <div className="p-4">
        <EmptyState
          title="No stores open in this zone yet"
          description="Simulated empty state preview. Try switching to Indiranagar or Koramangala."
          actionLabel="Change Address"
          onAction={() => onNavigate('address-select')}
        />
      </div>
    );
  }

  // Product Card helper
  const renderProductCard = (p: ProductItem) => {
    const wished = wishlistIds.includes(p.id);
    return (
      <div
        key={p.id}
        onClick={() => openProduct(p)}
        className="bg-white border border-slate-200/90 rounded-2xl p-3 flex flex-col justify-between hover:border-orange-300 transition-all cursor-pointer shadow-[var(--shadow-xs)]"
      >
        <div>
          <div className={`relative h-24 rounded-xl bg-gradient-to-br ${p.colorSwatch} flex items-center justify-center text-4xl mb-2.5`}>
            <span>{p.emoji}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleWishlist(p.id);
              }}
              aria-label="Toggle wishlist"
              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center text-slate-600 hover:text-rose-600 shadow-xs cursor-pointer"
            >
              <Heart className={`w-3.5 h-3.5 ${wished ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>
            {p.compareAtPrice && (
              <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-bold">
                SAVE ${(p.compareAtPrice - p.price).toFixed(2)}
              </span>
            )}
          </div>
          <div className="text-[11px] text-slate-500 truncate">{p.unit}</div>
          <h3 className="text-xs font-bold text-slate-900 line-clamp-2 mt-0.5 leading-snug">{p.name}</h3>
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div>
            <span className="text-sm font-extrabold font-mono text-slate-900">${p.price.toFixed(2)}</span>
            {p.compareAtPrice && (
              <span className="text-[11px] font-mono text-slate-400 line-through ml-1">
                ${p.compareAtPrice.toFixed(2)}
              </span>
            )}
          </div>
          <button
            type="button"
            disabled={p.stock === 0}
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(p);
            }}
            className={[
              'h-8 px-2.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer',
              p.stock === 0
                ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                : 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-600 hover:text-white',
            ].join(' ')}
          >
            {p.stock === 0 ? 'Sold out' : '+ Add'}
          </button>
        </div>
      </div>
    );
  };

  if (route === 'filters') {
    return (
      <div className="p-4 space-y-5 bg-white min-h-full">
        <div className="flex items-center justify-between">
          <button type="button" onClick={() => onNavigate('search-results')} className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800 cursor-pointer">
            <ArrowLeft className="w-4 h-4" /> Filters
          </button>
          <button
            type="button"
            onClick={() => {
              setFilterMaxEta(15);
              setFilterInStockOnly(true);
            }}
            className="text-xs font-semibold text-orange-600 cursor-pointer"
          >
            Reset
          </button>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-900">Maximum Delivery ETA: {filterMaxEta} mins</label>
            <input
              type="range"
              min={10}
              max={45}
              step={5}
              value={filterMaxEta}
              onChange={(e) => setFilterMaxEta(Number(e.target.value))}
              className="w-full accent-orange-600"
            />
          </div>
          <label className="flex items-center justify-between p-3 rounded-xl border border-slate-200 cursor-pointer">
            <span className="text-sm font-medium text-slate-900">In-stock items only</span>
            <input
              type="checkbox"
              checked={filterInStockOnly}
              onChange={(e) => setFilterInStockOnly(e.target.checked)}
              className="w-4 h-4 accent-orange-600"
            />
          </label>
        </div>
        <Button fullWidth size="lg" onClick={() => onNavigate('search-results')}>
          Apply Filters
        </Button>
      </div>
    );
  }

  if (route === 'search' || route === 'search-results' || route === 'product-listing' || route === 'category-browse') {
    const filtered = DEMO_PRODUCTS.filter((p) => {
      if (filterInStockOnly && p.stock === 0) return false;
      if (route === 'category-browse' && selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (route === 'search-results' && searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      }
      return true;
    });

    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => onNavigate('home')} className="p-2 rounded-xl bg-white border border-slate-200 cursor-pointer">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <SearchInput
            value={searchQuery}
            onChange={(v) => {
              setSearchQuery(v);
              if (route === 'search') onNavigate('search-results');
            }}
            placeholder="Search avocados, sourdough, milk..."
            className="flex-1"
          />
          <button
            type="button"
            onClick={() => onNavigate('filters')}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 cursor-pointer"
            aria-label="Open filters"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => {
                setSelectedCategory(c.name);
                onNavigate('category-browse');
              }}
              className={[
                'px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border cursor-pointer',
                selectedCategory === c.name
                  ? 'bg-orange-600 text-white border-transparent'
                  : 'bg-white text-slate-700 border-slate-200',
              ].join(' ')}
            >
              {c.emoji} {c.name}
            </button>
          ))}
        </div>

        {route === 'search' ? (
          <div className="space-y-3">
            <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Popular Searches</div>
            <div className="flex flex-wrap gap-2">
              {['Avocado', 'Sourdough', 'Cold Brew', 'A2 Milk', 'Eggs'].map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    setSearchQuery(term);
                    onNavigate('search-results');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-medium text-slate-700 hover:border-orange-300 cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">{filtered.map(renderProductCard)}</div>
        )}
      </div>
    );
  }

  if (route === 'store-discovery' || route === 'store-detail') {
    if (route === 'store-detail') {
      const storeProducts = DEMO_PRODUCTS.filter((p) => p.storeId === selectedStore.id || selectedStore.id === 'STR-201');
      return (
        <div className="pb-6">
          <div className="bg-slate-900 text-white p-4 space-y-3">
            <button type="button" onClick={() => onNavigate('store-discovery')} className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white cursor-pointer">
              <ArrowLeft className="w-4 h-4" /> All Stores
            </button>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h1 className="text-lg font-bold">{selectedStore.name}</h1>
                <p className="text-xs text-slate-300 mt-0.5">{selectedStore.address}</p>
              </div>
              <Badge tone="success">★ {selectedStore.rating || 4.8}</Badge>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-300">
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-orange-400" /> {selectedStore.prepTimeMins + 5} mins delivery</span>
              <span>· Free delivery over $15</span>
            </div>
          </div>
          <div className="p-4 space-y-3">
            <h2 className="text-sm font-bold text-slate-900">Store Catalogue</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">{storeProducts.map(renderProductCard)}</div>
          </div>
        </div>
      );
    }

    return (
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-bold text-slate-900">Nearby Stores</h1>
          <Badge tone="accent">{DEMO_STORES.length} open</Badge>
        </div>
        <div className="space-y-3">
          {DEMO_STORES.map((s) => (
            <div
              key={s.id}
              onClick={() => {
                setSelectedStore(s);
                onNavigate('store-detail');
              }}
              className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-between gap-3 hover:border-orange-300 cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0">
                  <Store className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 truncate">{s.name}</div>
                  <div className="text-xs text-slate-500 truncate">{s.address}</div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-600 mt-1">
                    <span className="font-semibold text-emerald-700">★ {s.rating || 4.7}</span>
                    <span>· {s.prepTimeMins + 6} mins</span>
                  </div>
                </div>
              </div>
              <Badge tone={s.status === 'Open' ? 'success' : 'warning'}>{s.status}</Badge>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (route === 'product-detail' || route === 'product-variants' || route === 'product-addons') {
    const p = selectedProduct;
    const activeVariant = p.variants.find((v) => v.id === selectedVariantId) || p.variants[0];
    const addonsTotal = p.addons
      .filter((a) => selectedAddonIds.includes(a.id))
      .reduce((sum, a) => sum + a.price, 0);
    const finalPrice = Math.max(0.5, p.price + (activeVariant?.priceDelta || 0) + addonsTotal);

    return (
      <div className="bg-white min-h-full flex flex-col justify-between">
        <div>
          <div className={`relative h-56 bg-gradient-to-br ${p.colorSwatch} flex items-center justify-center text-7xl`}>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="absolute top-4 left-4 w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span>{p.emoji}</span>
          </div>

          <div className="p-4 space-y-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <Badge tone="accent">{p.category}</Badge>
                <span className="text-xs text-slate-500 font-medium">{p.prepMins + 8} mins delivery</span>
              </div>
              <h1 className="text-xl font-extrabold text-slate-900 mt-2">{p.name}</h1>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{p.description}</p>
            </div>

            {/* Variants Section */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">Select Variant / Pack</h2>
                <button
                  type="button"
                  onClick={() => onNavigate('product-variants')}
                  className="text-[11px] font-semibold text-orange-600 cursor-pointer"
                >
                  Variants View
                </button>
              </div>
              <div className="grid grid-cols-1 gap-2">
                {p.variants.map((v) => {
                  const chosen = v.id === activeVariant?.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setSelectedVariantId(v.id)}
                      className={[
                        'p-3 rounded-xl border text-left flex items-center justify-between text-xs cursor-pointer',
                        chosen ? 'bg-orange-50 border-orange-500 font-semibold' : 'bg-white border-slate-200',
                      ].join(' ')}
                    >
                      <span>{v.label}</span>
                      <span className="font-mono">${(p.price + v.priceDelta).toFixed(2)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add-ons Section */}
            {p.addons.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">Optional Add-ons</h2>
                  <button
                    type="button"
                    onClick={() => onNavigate('product-addons')}
                    className="text-[11px] font-semibold text-orange-600 cursor-pointer"
                  >
                    Add-ons View
                  </button>
                </div>
                <div className="space-y-2">
                  {p.addons.map((a) => {
                    const checked = selectedAddonIds.includes(a.id);
                    return (
                      <label
                        key={a.id}
                        className={[
                          'p-3 rounded-xl border flex items-center justify-between text-xs cursor-pointer',
                          checked ? 'bg-orange-50 border-orange-400' : 'border-slate-200',
                        ].join(' ')}
                      >
                        <span className="flex items-center gap-2 font-medium text-slate-900">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={(e) => {
                              setSelectedAddonIds((prev) =>
                                e.target.checked ? [...prev, a.id] : prev.filter((x) => x !== a.id)
                              );
                            }}
                            className="accent-orange-600"
                          />
                          {a.label}
                        </span>
                        <span className="font-mono text-slate-700">+${a.price.toFixed(2)}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="p-4 border-t border-slate-200 bg-white sticky bottom-0 flex items-center justify-between gap-3">
          <div>
            <div className="text-[11px] text-slate-500">Item Total</div>
            <div className="text-lg font-extrabold font-mono text-slate-900">${finalPrice.toFixed(2)}</div>
          </div>
          <Button
            size="lg"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => {
              const addonLabels = p.addons.filter((a) => selectedAddonIds.includes(a.id)).map((a) => a.label);
              onAddToCart(p, activeVariant?.label, addonLabels, finalPrice);
            }}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    );
  }

  // HOME SCREEN
  return (
    <div className="p-4 space-y-6 pb-8">
      {/* Location Header */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onNavigate('address-select')}
          className="flex items-center gap-2 text-left min-w-0 cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1 text-xs font-extrabold text-slate-900">
              <span>14 mins · Home</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </div>
            <p className="text-[11px] text-slate-500 truncate max-w-[220px] sm:max-w-sm">{selectedAddress}</p>
          </div>
        </button>
        <Badge tone="success" dot>Express Live</Badge>
      </div>

      {/* Search Bar */}
      <button
        type="button"
        onClick={() => onNavigate('search')}
        className="w-full h-11 px-3.5 rounded-2xl bg-white border border-slate-200 flex items-center gap-2.5 text-sm text-slate-400 shadow-xs hover:border-slate-300 cursor-pointer"
      >
        <Search className="w-4 h-4 text-orange-600" />
        <span>Search groceries, sourdough, coffee...</span>
      </button>

      {/* Promotional Banners */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-orange-950 text-white p-4 sm:p-5 flex items-center justify-between gap-4">
        <div className="space-y-1.5">
          <Badge tone="warning" className="bg-amber-400/20 text-amber-200 border-amber-300/30">
            FLASH OFFER · CODE FRESH15
          </Badge>
          <h2 className="text-lg font-extrabold leading-tight">15% off Fresh Morning Harvest</h2>
          <p className="text-xs text-slate-300">Delivered chilled in under 15 mins.</p>
          <Button size="xs" className="mt-1" onClick={() => onNavigate('category-browse')}>
            Shop Offers
          </Button>
        </div>
        <div className="text-5xl shrink-0">🥗</div>
      </div>

      {/* Category Icons */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-sm font-bold text-slate-900">Shop by Category</h2>
          <button type="button" onClick={() => onNavigate('category-browse')} className="text-xs font-semibold text-orange-600 cursor-pointer">
            See all
          </button>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {categories.map((c) => (
            <button
              key={c.name}
              type="button"
              onClick={() => {
                setSelectedCategory(c.name);
                onNavigate('category-browse');
              }}
              className="flex flex-col items-center gap-1.5 p-2 rounded-2xl bg-white border border-slate-200/80 hover:border-orange-300 cursor-pointer"
            >
              <span className="text-2xl">{c.emoji}</span>
              <span className="text-[10px] font-semibold text-slate-700 text-center leading-tight line-clamp-1">
                {c.name.split(' ')[0]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Popular Products */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-sm font-bold text-slate-900">Popular Near You</h2>
          <button type="button" onClick={() => onNavigate('product-listing')} className="text-xs font-semibold text-orange-600 cursor-pointer">
            View all
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {DEMO_PRODUCTS.filter((p) => p.popular).map(renderProductCard)}
        </div>
      </div>

      {/* Offers Strip */}
      <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Tag className="w-5 h-5 text-emerald-700 shrink-0" />
          <div>
            <div className="text-xs font-bold text-emerald-950">Free Express Delivery unlocked above $15</div>
            <div className="text-[11px] text-emerald-800">Valid on FreshBasket & Artisan Roast</div>
          </div>
        </div>
      </div>

      {/* Nearby & Recommended Stores */}
      <div>
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-sm font-bold text-slate-900">Recommended & Nearby Stores</h2>
          <button type="button" onClick={() => onNavigate('store-discovery')} className="text-xs font-semibold text-orange-600 cursor-pointer">
            Explore
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {DEMO_STORES.slice(0, 2).map((s) => (
            <div
              key={s.id}
              onClick={() => {
                setSelectedStore(s);
                onNavigate('store-detail');
              }}
              className="bg-white border border-slate-200 rounded-2xl p-3.5 flex items-center justify-between gap-3 hover:border-orange-300 cursor-pointer"
            >
              <div className="min-w-0">
                <div className="text-sm font-bold text-slate-900 truncate">{s.name}</div>
                <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
                  <span className="inline-flex items-center gap-0.5 text-emerald-700 font-semibold">
                    <Star className="w-3 h-3 fill-emerald-600" /> {s.rating}
                  </span>
                  <span>· {s.prepTimeMins + 6} mins</span>
                </div>
              </div>
              <Badge tone="success" dot>{s.status}</Badge>
            </div>
          ))}
        </div>
      </div>

      {/* Recently Viewed */}
      <div>
        <h2 className="text-sm font-bold text-slate-900 mb-2.5">Recently Viewed</h2>
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {DEMO_PRODUCTS.slice(0, 3).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => openProduct(p)}
              className="shrink-0 w-44 p-2.5 rounded-xl bg-white border border-slate-200 flex items-center gap-2.5 text-left hover:border-orange-300 cursor-pointer"
            >
              <span className="text-2xl">{p.emoji}</span>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-slate-900 truncate">{p.name}</div>
                <div className="text-xs font-mono font-bold text-orange-600">${p.price.toFixed(2)}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
