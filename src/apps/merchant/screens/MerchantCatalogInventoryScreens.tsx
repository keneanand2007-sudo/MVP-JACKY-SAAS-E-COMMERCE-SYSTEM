import React, { useState } from 'react';
import {
  AlertTriangle,
  Edit3,
  Layers,
  Minus,
  PackageCheck,
  Percent,
  Plus,
  Tag,
} from 'lucide-react';
import {
  Badge,
  Breadcrumbs,
  Button,
  Card,
  Column,
  DataTable,
  Input,
  Modal,
  SectionHeader,
  Select,
  StatCard,
  Tabs,
  useToast,
} from '../../../design-system/components';
import { DEMO_PRODUCTS, ProductItem } from '../../../data/demoData';

export type MerchantCatalogRoute =
  | 'catalogue'
  | 'product-create'
  | 'product-edit'
  | 'categories'
  | 'variants'
  | 'addons'
  | 'inventory'
  | 'stock-adjust'
  | 'low-stock'
  | 'pricing'
  | 'discounts';

export const MerchantCatalogInventoryScreens: React.FC<{
  route: MerchantCatalogRoute;
  uiState: 'ready' | 'loading' | 'empty' | 'error';
  onNavigate: (r: string) => void;
}> = ({ route, uiState, onNavigate }) => {
  const { pushToast } = useToast();
  const [products, setProducts] = useState<ProductItem[]>(DEMO_PRODUCTS);
  const [editingProduct, setEditingProduct] = useState<ProductItem>(DEMO_PRODUCTS[0]);
  const [newCategoryOpen, setNewCategoryOpen] = useState(false);

  const adjustStock = (id: string, delta: number) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const nextStock = Math.max(0, p.stock + delta);
        const status: ProductItem['status'] =
          nextStock === 0 ? 'Out of Stock' : nextStock <= p.lowStockThreshold ? 'Low Stock' : 'Active';
        return { ...p, stock: nextStock, status };
      })
    );
    pushToast({ tone: 'info', title: 'Stock adjusted in UI preview' });
  };

  if (route === 'product-create' || route === 'product-edit') {
    const isEdit = route === 'product-edit';
    const p = isEdit ? editingProduct : null;
    return (
      <div className="space-y-5 max-w-3xl">
        <Breadcrumbs
          items={[
            { label: 'Product Catalogue', onClick: () => onNavigate('catalogue') },
            { label: isEdit ? `Edit: ${p?.name}` : 'Create Product' },
          ]}
        />
        <SectionHeader
          title={isEdit ? `Edit Product — ${p?.name}` : 'Create New Product'}
          description="Define pricing, inventory thresholds, variants, and add-on modifiers."
          action={
            <Button variant="outline" size="sm" onClick={() => onNavigate('catalogue')}>
              Cancel
            </Button>
          }
        />
        <Card className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Product Title" defaultValue={p?.name || ''} placeholder="e.g. Organic Alphonso Mangoes" />
            <Input label="SKU Code" defaultValue={p?.sku || 'FB-NEW-001'} className="font-mono" />
            <Select
              label="Category"
              defaultValue={p?.category || 'Fresh Produce'}
              options={[
                { label: 'Fresh Produce', value: 'Fresh Produce' },
                { label: 'Dairy & Eggs', value: 'Dairy & Eggs' },
                { label: 'Bakery & Breads', value: 'Bakery & Breads' },
                { label: 'Beverages', value: 'Beverages' },
              ]}
            />
            <Input label="Unit / Pack Size" defaultValue={p?.unit || '500g Pack'} />
            <Input label="Selling Price ($)" type="number" defaultValue={p?.price ?? 5.99} />
            <Input label="Initial Stock Qty" type="number" defaultValue={p?.stock ?? 25} />
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs">
            <div>
              <span className="font-semibold text-slate-900">Variants & Add-ons</span>
              <p className="text-slate-500 mt-0.5">
                {p ? `${p.variants.length} variants · ${p.addons.length} add-ons attached` : 'Configure size/pack variants after saving'}
              </p>
            </div>
            <div className="flex gap-2">
              <Button size="xs" variant="outline" onClick={() => onNavigate('variants')}>Variants</Button>
              <Button size="xs" variant="outline" onClick={() => onNavigate('addons')}>Add-ons</Button>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button
              size="sm"
              onClick={() => {
                pushToast({
                  tone: 'success',
                  title: isEdit ? 'Product changes saved (Preview)' : 'New product published (Preview)',
                });
                onNavigate('catalogue');
              }}
            >
              {isEdit ? 'Save Product' : 'Publish Product'}
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  if (route === 'categories') {
    const cats = [
      { name: 'Fresh Produce', count: 42, status: 'Active' },
      { name: 'Dairy & Eggs', count: 28, status: 'Active' },
      { name: 'Bakery & Breads', count: 19, status: 'Active' },
      { name: 'Beverages', count: 31, status: 'Active' },
    ];
    return (
      <div className="space-y-5">
        <SectionHeader
          title="Categories"
          description="Organize storefront shelves and Quickery customer navigation icons."
          action={
            <Button size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />} onClick={() => setNewCategoryOpen(true)}>
              New Category
            </Button>
          }
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cats.map((c) => (
            <Card key={c.name}>
              <div className="flex items-center justify-between mb-2">
                <Layers className="w-4 h-4 text-accent" />
                <Badge tone="success">{c.status}</Badge>
              </div>
              <h3 className="text-sm font-bold text-slate-900">{c.name}</h3>
              <p className="text-xs text-slate-500 mt-1">{c.count} active SKUs</p>
            </Card>
          ))}
        </div>
        <Modal
          open={newCategoryOpen}
          onClose={() => setNewCategoryOpen(false)}
          title="Add Store Category"
          footer={
            <>
              <Button variant="outline" size="sm" onClick={() => setNewCategoryOpen(false)}>Cancel</Button>
              <Button size="sm" onClick={() => { setNewCategoryOpen(false); pushToast({ tone: 'success', title: 'Category created (Preview)' }); }}>Create</Button>
            </>
          }
        >
          <Input label="Category Name" placeholder="e.g. Artisan Cheeses" />
        </Modal>
      </div>
    );
  }

  if (route === 'variants' || route === 'addons') {
    const isVariants = route === 'variants';
    return (
      <div className="space-y-5">
        <SectionHeader
          title={isVariants ? 'Product Variants' : 'Product Add-ons'}
          description={
            isVariants
              ? 'Manage pack weights, portion sizes, and per-variant price deltas.'
              : 'Configure optional extras, gift sleeves, and prep modifiers.'
          }
          action={
            <Tabs
              variant="pill"
              activeId={route}
              onChange={onNavigate}
              items={[
                { id: 'variants', label: 'Variants' },
                { id: 'addons', label: 'Add-ons' },
              ]}
            />
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.slice(0, 4).map((p) => (
            <Card key={p.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-sm font-bold text-slate-900">{p.emoji} {p.name}</div>
                <Badge tone="neutral">{p.sku}</Badge>
              </div>
              <div className="space-y-1.5">
                {isVariants
                  ? p.variants.map((v) => (
                      <div key={v.id} className="flex justify-between text-xs p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                        <span className="font-medium text-slate-800">{v.label}</span>
                        <span className="font-mono text-slate-700">
                          {v.priceDelta === 0 ? 'Base' : v.priceDelta > 0 ? `+$${v.priceDelta.toFixed(2)}` : `-$${Math.abs(v.priceDelta).toFixed(2)}`}
                        </span>
                      </div>
                    ))
                  : (p.addons.length > 0 ? p.addons : [{ id: 'none', label: 'No add-ons configured', price: 0 }]).map((a) => (
                      <div key={a.id} className="flex justify-between text-xs p-2 rounded-lg bg-slate-50 border border-slate-200/80">
                        <span className="font-medium text-slate-800">{a.label}</span>
                        <span className="font-mono text-slate-700">{a.price > 0 ? `+$${a.price.toFixed(2)}` : '—'}</span>
                      </div>
                    ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 'inventory' || route === 'stock-adjust' || route === 'low-stock') {
    const isLow = route === 'low-stock';
    const list = isLow ? products.filter((p) => p.stock <= p.lowStockThreshold) : products;

    return (
      <div className="space-y-5">
        <SectionHeader
          title={
            route === 'low-stock'
              ? 'Low Stock & Out-of-Stock Alerts'
              : route === 'stock-adjust'
              ? 'Quick Stock Adjustment'
              : 'Inventory Dashboard'
          }
          description="Monitor shelf quantities and prevent out-of-stock order cancellations."
          action={
            <Tabs
              variant="pill"
              activeId={route}
              onChange={onNavigate}
              items={[
                { id: 'inventory', label: 'Overview' },
                { id: 'stock-adjust', label: 'Adjust Stock' },
                { id: 'low-stock', label: 'Low Stock', count: products.filter((p) => p.stock <= p.lowStockThreshold).length },
              ]}
            />
          }
        />

        {route === 'inventory' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard title="Total Active SKUs" value={products.length} icon={<PackageCheck className="w-4 h-4" />} />
            <StatCard title="Low Stock Warnings" value={products.filter((p) => p.status === 'Low Stock').length} deltaType="negative" delta="Needs refill" icon={<AlertTriangle className="w-4 h-4" />} />
            <StatCard title="Out of Stock" value={products.filter((p) => p.stock === 0).length} deltaType="negative" delta="Paused on app" icon={<AlertTriangle className="w-4 h-4" />} />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {list.map((p) => (
            <Card key={p.id} padding="sm" className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xl shrink-0">
                  {p.emoji}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900 truncate">{p.name}</div>
                  <div className="text-xs text-slate-500 font-mono">
                    {p.sku} · Threshold {p.lowStockThreshold}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Badge tone={p.stock === 0 ? 'error' : p.stock <= p.lowStockThreshold ? 'warning' : 'success'} dot>
                  {p.stock} units
                </Badge>
                <div className="inline-flex items-center border border-slate-200 rounded-lg overflow-hidden">
                  <button
                    type="button"
                    onClick={() => adjustStock(p.id, -1)}
                    className="p-1.5 hover:bg-slate-100 text-slate-600 cursor-pointer"
                    aria-label="Decrease stock"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => adjustStock(p.id, 5)}
                    className="p-1.5 hover:bg-slate-100 text-slate-600 border-l border-slate-200 cursor-pointer"
                    aria-label="Add 5 stock"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (route === 'pricing' || route === 'discounts') {
    const isDiscounts = route === 'discounts';
    return (
      <div className="space-y-5">
        <SectionHeader
          title={isDiscounts ? 'Discounts & Store Offers' : 'Pricing Management'}
          description={
            isDiscounts
              ? 'Launch promo codes, bundle markdowns, and flash deals visible in Quickery Customer.'
              : 'Review selling prices, MRP strikethroughs, and margin targets.'
          }
          action={
            <Tabs
              variant="pill"
              activeId={route}
              onChange={onNavigate}
              items={[
                { id: 'pricing', label: 'Pricing Matrix' },
                { id: 'discounts', label: 'Active Discounts' },
              ]}
            />
          }
        />

        {isDiscounts ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { code: 'FRESH15', desc: '15% off Fresh Produce orders above $18', redemptions: '142 used', status: 'Active' },
              { code: 'MORNINGBAKERY', desc: '$2 off Sourdough + Cold Brew combo', redemptions: '88 used', status: 'Active' },
            ].map((d) => (
              <Card key={d.code} className="flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-accent" />
                    <span className="font-mono text-sm font-bold text-slate-900">{d.code}</span>
                    <Badge tone="success">{d.status}</Badge>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{d.desc}</p>
                </div>
                <div className="text-xs font-medium text-slate-500">{d.redemptions}</div>
              </Card>
            ))}
          </div>
        ) : (
          <Card padding="none" className="overflow-hidden">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs text-slate-500">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3 text-right">Compare At</th>
                  <th className="px-4 py-3 text-right">Selling Price</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.map((p) => (
                  <tr key={p.id}>
                    <td className="px-4 py-3 font-medium text-slate-900">{p.emoji} {p.name}</td>
                    <td className="px-4 py-3 text-right font-mono text-slate-400 line-through">
                      {p.compareAtPrice ? `$${p.compareAtPrice.toFixed(2)}` : '—'}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-bold text-slate-900">${p.price.toFixed(2)}</td>
                    <td className="px-4 py-3 text-right">
                      <Button
                        size="xs"
                        variant="outline"
                        leftIcon={<Percent className="w-3 h-3" />}
                        onClick={() => {
                          setEditingProduct(p);
                          onNavigate('product-edit');
                        }}
                      >
                        Edit Price
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </div>
    );
  }

  // Product Catalogue
  const cols: Column<ProductItem>[] = [
    {
      key: 'name',
      header: 'Product',
      sortable: true,
      sortValue: (p) => p.name,
      render: (p) => (
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-lg shrink-0">
            {p.emoji}
          </div>
          <div>
            <div className="font-semibold text-slate-900">{p.name}</div>
            <div className="text-xs text-slate-500 font-mono">{p.sku} · {p.unit}</div>
          </div>
        </div>
      ),
    },
    { key: 'category', header: 'Category', render: (p) => <span className="text-xs">{p.category}</span> },
    {
      key: 'price',
      header: 'Price',
      sortable: true,
      align: 'right',
      sortValue: (p) => p.price,
      render: (p) => <span className="font-mono font-semibold tabular-nums">${p.price.toFixed(2)}</span>,
    },
    {
      key: 'stock',
      header: 'Stock',
      sortable: true,
      align: 'right',
      sortValue: (p) => p.stock,
      render: (p) => <span className="font-mono tabular-nums">{p.stock}</span>,
    },
    {
      key: 'status',
      header: 'Status',
      render: (p) => (
        <Badge tone={p.status === 'Active' ? 'success' : p.status === 'Low Stock' ? 'warning' : 'error'} dot>
          {p.status}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: 'Edit',
      align: 'right',
      render: (p) => (
        <Button
          size="xs"
          variant="ghost"
          leftIcon={<Edit3 className="w-3.5 h-3.5" />}
          onClick={(e) => {
            e.stopPropagation();
            setEditingProduct(p);
            onNavigate('product-edit');
          }}
        >
          Edit
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Product Catalogue"
        description="Manage store SKUs, variants, add-on options, and storefront visibility."
        action={
          <Button size="sm" leftIcon={<Plus className="w-3.5 h-3.5" />} onClick={() => onNavigate('product-create')}>
            Create Product
          </Button>
        }
      />
      <DataTable
        data={products}
        columns={cols}
        keyField="id"
        uiState={uiState}
        searchPlaceholder="Search product name or SKU..."
        searchFilter={(p, q) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)}
        filterOptions={[
          { label: 'All', value: 'all' },
          { label: 'Active', value: 'Active' },
          { label: 'Low Stock', value: 'Low Stock' },
          { label: 'Out of Stock', value: 'Out of Stock' },
        ]}
        filterMatch={(p, f) => p.status === f}
        onRowClick={(p) => {
          setEditingProduct(p);
          onNavigate('product-edit');
        }}
      />
    </div>
  );
};
