export interface MerchantRecord {
  id: string;
  name: string;
  owner: string;
  email: string;
  category: string;
  storesCount: number;
  monthlyGmv: number;
  commissionRate: number;
  plan: 'Starter' | 'Growth' | 'Enterprise';
  status: 'Active' | 'Pending' | 'Suspended' | 'Rejected';
  joinedAt: string;
  city: string;
  kycDoc: string;
}

export interface StoreRecord {
  id: string;
  name: string;
  merchantName: string;
  city: string;
  address: string;
  status: 'Open' | 'Paused' | 'Closed' | 'Review';
  rating: number;
  ordersToday: number;
  prepTimeMins: number;
  revenueToday: number;
  deliveryRadiusKm: number;
}

export interface CustomerRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  ordersCount: number;
  ltv: number;
  status: 'Verified' | 'Flagged' | 'Blocked';
  lastOrder: string;
}

export interface RiderRecord {
  id: string;
  name: string;
  phone: string;
  vehicle: string;
  zone: string;
  status: 'Online' | 'On Delivery' | 'Offline' | 'KYC Pending';
  rating: number;
  deliveriesCompleted: number;
  earningsWeek: number;
}

export interface AuditLogRecord {
  id: string;
  actor: string;
  role: string;
  action: string;
  target: string;
  ip: string;
  timestamp: string;
  severity: 'info' | 'warning' | 'critical';
}

export interface ProductItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  storeName: string;
  storeId: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  lowStockThreshold: number;
  status: 'Active' | 'Low Stock' | 'Out of Stock' | 'Draft';
  unit: string;
  prepMins: number;
  colorSwatch: string;
  emoji: string;
  description: string;
  variants: Array<{ id: string; label: string; priceDelta: number }>;
  addons: Array<{ id: string; label: string; price: number }>;
  popular?: boolean;
}

export interface OrderRecord {
  id: string;
  customerName: string;
  customerPhone: string;
  address: string;
  storeName: string;
  items: Array<{ name: string; qty: number; price: number; variant?: string }>;
  total: number;
  status: 'New' | 'Preparing' | 'Ready' | 'Picked Up' | 'Delivered' | 'Cancelled';
  placedAt: string;
  etaMins: number;
  paymentMethod: string;
  otp: string;
  riderName?: string;
}

export const DEMO_MERCHANTS: MerchantRecord[] = [
  {
    id: 'MRC-101',
    name: 'FreshBasket Groceries',
    owner: 'Aarav Mehta',
    email: 'aarav@freshbasket.io',
    category: 'Grocery & Daily',
    storesCount: 6,
    monthlyGmv: 148200,
    commissionRate: 12,
    plan: 'Enterprise',
    status: 'Active',
    joinedAt: '2026-02-14',
    city: 'Indiranagar, BLR',
    kycDoc: 'GSTIN-29ABCDE1234F1Z5 · Verified',
  },
  {
    id: 'MRC-102',
    name: 'Artisan Roast & Bakery',
    owner: 'Elena Rostova',
    email: 'elena@artisanroast.co',
    category: 'Cafe & Bakery',
    storesCount: 3,
    monthlyGmv: 64900,
    commissionRate: 15,
    plan: 'Growth',
    status: 'Active',
    joinedAt: '2026-04-02',
    city: 'Koramangala, BLR',
    kycDoc: 'FSSAI-1122334455 · Verified',
  },
  {
    id: 'MRC-103',
    name: 'MedSwift Pharmacy',
    owner: 'Dr. Kabir Nair',
    email: 'kabir@medswift.health',
    category: 'Pharmacy',
    storesCount: 4,
    monthlyGmv: 92400,
    commissionRate: 10,
    plan: 'Enterprise',
    status: 'Active',
    joinedAt: '2026-05-19',
    city: 'HSR Layout, BLR',
    kycDoc: 'DL-KA-BLR-8821 · Verified',
  },
  {
    id: 'MRC-104',
    name: 'GreenLeaf Organics',
    owner: 'Maya Krishnan',
    email: 'maya@greenleaf.org',
    category: 'Organic Produce',
    storesCount: 1,
    monthlyGmv: 0,
    commissionRate: 14,
    plan: 'Growth',
    status: 'Pending',
    joinedAt: '2026-12-01',
    city: 'Jayanagar, BLR',
    kycDoc: 'FSSAI-9918273645 · Awaiting Review',
  },
  {
    id: 'MRC-105',
    name: 'UrbanBowl Kitchen',
    owner: 'Rohan Kapoor',
    email: 'rohan@urbanbowl.in',
    category: 'Cloud Kitchen',
    storesCount: 2,
    monthlyGmv: 41300,
    commissionRate: 18,
    plan: 'Starter',
    status: 'Pending',
    joinedAt: '2026-12-02',
    city: 'Whitefield, BLR',
    kycDoc: 'GSTIN-29XYZPQ9876K1Z2 · Awaiting Review',
  },
  {
    id: 'MRC-106',
    name: 'PetPals Supply Co.',
    owner: 'Sana Siddiqui',
    email: 'sana@petpals.shop',
    category: 'Pet Care',
    storesCount: 2,
    monthlyGmv: 28750,
    commissionRate: 15,
    plan: 'Growth',
    status: 'Suspended',
    joinedAt: '2026-07-09',
    city: 'MG Road, BLR',
    kycDoc: 'Tax Certificate Expired',
  },
];

export const DEMO_STORES: StoreRecord[] = [
  {
    id: 'STR-201',
    name: 'FreshBasket — Indiranagar 100ft',
    merchantName: 'FreshBasket Groceries',
    city: 'Indiranagar',
    address: '412, 100 Feet Road, Indiranagar',
    status: 'Open',
    rating: 4.9,
    ordersToday: 184,
    prepTimeMins: 8,
    revenueToday: 6420,
    deliveryRadiusKm: 4.5,
  },
  {
    id: 'STR-202',
    name: 'FreshBasket — Koramangala 4th',
    merchantName: 'FreshBasket Groceries',
    city: 'Koramangala',
    address: '88, 80 Feet Road, 4th Block',
    status: 'Open',
    rating: 4.8,
    ordersToday: 142,
    prepTimeMins: 10,
    revenueToday: 5110,
    deliveryRadiusKm: 5.0,
  },
  {
    id: 'STR-203',
    name: 'Artisan Roast — Flagship Cafe',
    merchantName: 'Artisan Roast & Bakery',
    city: 'Koramangala',
    address: '19, 12th Main, Koramangala',
    status: 'Open',
    rating: 4.9,
    ordersToday: 96,
    prepTimeMins: 12,
    revenueToday: 2890,
    deliveryRadiusKm: 3.5,
  },
  {
    id: 'STR-204',
    name: 'MedSwift — HSR Sector 2',
    merchantName: 'MedSwift Pharmacy',
    city: 'HSR Layout',
    address: '27th Main Road, Sector 2',
    status: 'Paused',
    rating: 4.7,
    ordersToday: 53,
    prepTimeMins: 6,
    revenueToday: 1940,
    deliveryRadiusKm: 6.0,
  },
  {
    id: 'STR-205',
    name: 'GreenLeaf — Jayanagar Hub',
    merchantName: 'GreenLeaf Organics',
    city: 'Jayanagar',
    address: '11th Cross, 4th Block',
    status: 'Review',
    rating: 0,
    ordersToday: 0,
    prepTimeMins: 10,
    revenueToday: 0,
    deliveryRadiusKm: 4.0,
  },
];

export const DEMO_CUSTOMERS: CustomerRecord[] = [
  { id: 'CUS-801', name: 'Ananya Sharma', phone: '+91 98450 11223', email: 'ananya.s@mail.com', city: 'Indiranagar', ordersCount: 47, ltv: 1840, status: 'Verified', lastOrder: '14 mins ago' },
  { id: 'CUS-802', name: 'Vikram Deshmukh', phone: '+91 99001 44556', email: 'vikram.d@mail.com', city: 'Koramangala', ordersCount: 23, ltv: 920, status: 'Verified', lastOrder: '2 hours ago' },
  { id: 'CUS-803', name: 'Priya Menon', phone: '+91 97412 88990', email: 'priya.m@mail.com', city: 'HSR Layout', ordersCount: 61, ltv: 2510, status: 'Verified', lastOrder: 'Yesterday' },
  { id: 'CUS-804', name: 'Rahul Verma', phone: '+91 96111 33442', email: 'rahul.v@mail.com', city: 'Whitefield', ordersCount: 8, ltv: 195, status: 'Flagged', lastOrder: '3 days ago' },
  { id: 'CUS-805', name: 'Neha Kulkarni', phone: '+91 98862 77119', email: 'neha.k@mail.com', city: 'Jayanagar', ordersCount: 34, ltv: 1310, status: 'Verified', lastOrder: '5 hours ago' },
];

export const DEMO_RIDERS: RiderRecord[] = [
  { id: 'RDR-301', name: 'Karthik Gowda', phone: '+91 98455 20191', vehicle: 'EV Scooter · KA-01-EV-4421', zone: 'Indiranagar', status: 'On Delivery', rating: 4.94, deliveriesCompleted: 1248, earningsWeek: 485 },
  { id: 'RDR-302', name: 'Imran Pasha', phone: '+91 99002 67123', vehicle: 'Bike · KA-03-MN-9910', zone: 'Koramangala', status: 'Online', rating: 4.88, deliveriesCompleted: 982, earningsWeek: 410 },
  { id: 'RDR-303', name: 'Deepak Yadav', phone: '+91 97319 55801', vehicle: 'EV Scooter · KA-05-EV-1129', zone: 'HSR Layout', status: 'Online', rating: 4.91, deliveriesCompleted: 734, earningsWeek: 362 },
  { id: 'RDR-304', name: 'Suresh Babu', phone: '+91 96118 44120', vehicle: 'Bike · KA-02-JK-3021', zone: 'Whitefield', status: 'Offline', rating: 4.76, deliveriesCompleted: 419, earningsWeek: 198 },
  { id: 'RDR-305', name: 'Arjun Nair', phone: '+91 98801 99234', vehicle: 'E-Cycle · EV-BLR-092', zone: 'Indiranagar', status: 'KYC Pending', rating: 0, deliveriesCompleted: 0, earningsWeek: 0 },
];

export const DEMO_AUDIT_LOGS: AuditLogRecord[] = [
  { id: 'AUD-901', actor: 'Siddharth Rao', role: 'Super Admin', action: 'Updated Platform Commission Tier (Grocery -> 12%)', target: 'MRC-101', ip: '103.21.58.14', timestamp: '2026-12-03 13:18:04', severity: 'info' },
  { id: 'AUD-902', actor: 'Meera Iyer', role: 'Compliance Ops', action: 'Suspended Merchant Account (Expired Tax Certificate)', target: 'MRC-106', ip: '103.21.58.42', timestamp: '2026-12-03 11:42:19', severity: 'warning' },
  { id: 'AUD-903', actor: 'Siddharth Rao', role: 'Super Admin', action: 'Exported Monthly Settlement Ledger (CSV)', target: 'FIN-2026-11', ip: '103.21.58.14', timestamp: '2026-12-03 09:05:51', severity: 'info' },
  { id: 'AUD-904', actor: 'System Security', role: 'Automated Guard', action: 'Blocked 4 Failed Admin MFA Attempts', target: 'ADM-014', ip: '45.112.91.201', timestamp: '2026-12-02 22:11:09', severity: 'critical' },
];

export const DEMO_PRODUCTS: ProductItem[] = [
  {
    id: 'PRD-01',
    sku: 'FB-AVO-250',
    name: 'Hass Avocados (Ripe Pack)',
    category: 'Fresh Produce',
    storeName: 'FreshBasket — Indiranagar 100ft',
    storeId: 'STR-201',
    price: 6.5,
    compareAtPrice: 8.0,
    stock: 42,
    lowStockThreshold: 15,
    status: 'Active',
    unit: '2 pcs · 320g',
    prepMins: 4,
    colorSwatch: 'from-emerald-100 to-lime-50',
    emoji: '🥑',
    description: 'Hand-picked creamy Hass avocados ripened naturally for immediate slicing or guacamole.',
    variants: [
      { id: 'v1', label: 'Pack of 2 (320g)', priceDelta: 0 },
      { id: 'v2', label: 'Family Pack of 4 (640g)', priceDelta: 5.5 },
    ],
    addons: [
      { id: 'a1', label: 'Eco Paper Insulated Bag', price: 0.5 },
      { id: 'a2', label: 'Fresh Lime & Cilantro Kit', price: 1.5 },
    ],
    popular: true,
  },
  {
    id: 'PRD-02',
    sku: 'AR-SRD-450',
    name: 'Country Sourdough Loaf',
    category: 'Bakery & Breads',
    storeName: 'Artisan Roast — Flagship Cafe',
    storeId: 'STR-203',
    price: 5.75,
    compareAtPrice: 6.5,
    stock: 9,
    lowStockThreshold: 12,
    status: 'Low Stock',
    unit: '450g Whole Loaf',
    prepMins: 5,
    colorSwatch: 'from-amber-100 to-orange-50',
    emoji: '🍞',
    description: '36-hour slow-fermented stone-ground sourdough with crisp caramelized crust.',
    variants: [
      { id: 'v1', label: 'Whole Loaf', priceDelta: 0 },
      { id: 'v2', label: 'Thick Sliced', priceDelta: 0.5 },
    ],
    addons: [
      { id: 'a1', label: 'Whipped Cultured Butter (50g)', price: 1.75 },
      { id: 'a2', label: 'Garlic Herb Spread', price: 1.5 },
    ],
    popular: true,
  },
  {
    id: 'PRD-03',
    sku: 'FB-MLK-1L',
    name: 'A2 Grass-Fed Whole Milk',
    category: 'Dairy & Eggs',
    storeName: 'FreshBasket — Indiranagar 100ft',
    storeId: 'STR-201',
    price: 3.4,
    stock: 64,
    lowStockThreshold: 20,
    status: 'Active',
    unit: '1 Litre Glass Bottle',
    prepMins: 3,
    colorSwatch: 'from-sky-100 to-indigo-50',
    emoji: '🥛',
    description: 'Farm-fresh chilled A2 milk delivered within 4 hours of morning milking.',
    variants: [
      { id: 'v1', label: '1 Litre Bottle', priceDelta: 0 },
      { id: 'v2', label: '500 ml Bottle', priceDelta: -1.5 },
    ],
    addons: [{ id: 'a1', label: 'Chilled Ice Pack Sleeve', price: 0.4 }],
    popular: true,
  },
  {
    id: 'PRD-04',
    sku: 'AR-CLD-300',
    name: 'Single-Origin Cold Brew',
    category: 'Beverages',
    storeName: 'Artisan Roast — Flagship Cafe',
    storeId: 'STR-203',
    price: 4.5,
    stock: 28,
    lowStockThreshold: 10,
    status: 'Active',
    unit: '300 ml Chilled',
    prepMins: 4,
    colorSwatch: 'from-stone-200 to-amber-50',
    emoji: '☕',
    description: '18-hour steeped Chikmagalur Arabica with notes of dark cacao and toasted hazelnut.',
    variants: [
      { id: 'v1', label: 'Black (Unsweetened)', priceDelta: 0 },
      { id: 'v2', label: 'Oat Milk Latte', priceDelta: 1.0 },
    ],
    addons: [
      { id: 'a1', label: 'Extra Espresso Shot', price: 1.2 },
      { id: 'a2', label: 'Vanilla Bean Syrup', price: 0.75 },
    ],
    popular: true,
  },
  {
    id: 'PRD-05',
    sku: 'FB-STR-250',
    name: 'Mahabaleshwar Strawberries',
    category: 'Fresh Produce',
    storeName: 'FreshBasket — Indiranagar 100ft',
    storeId: 'STR-201',
    price: 4.9,
    compareAtPrice: 6.2,
    stock: 0,
    lowStockThreshold: 10,
    status: 'Out of Stock',
    unit: '250g Punnet',
    prepMins: 3,
    colorSwatch: 'from-rose-100 to-red-50',
    emoji: '🍓',
    description: 'Sweet ruby-red morning-harvest strawberries packed in ventilated punnets.',
    variants: [{ id: 'v1', label: '250g Punnet', priceDelta: 0 }],
    addons: [{ id: 'a1', label: 'Dark Chocolate Dip Cup', price: 1.8 }],
  },
  {
    id: 'PRD-06',
    sku: 'FB-EGG-12',
    name: 'Free-Range Brown Eggs',
    category: 'Dairy & Eggs',
    storeName: 'FreshBasket — Indiranagar 100ft',
    storeId: 'STR-201',
    price: 4.2,
    stock: 7,
    lowStockThreshold: 12,
    status: 'Low Stock',
    unit: 'Pack of 12',
    prepMins: 3,
    colorSwatch: 'from-yellow-100 to-amber-50',
    emoji: '🥚',
    description: 'Pasture-raised heritage brown eggs rich in Omega-3 with deep golden yolks.',
    variants: [
      { id: 'v1', label: '12 Eggs', priceDelta: 0 },
      { id: 'v2', label: '6 Eggs', priceDelta: -1.8 },
    ],
    addons: [],
  },
];

export const DEMO_ORDERS: OrderRecord[] = [
  {
    id: 'ORD-98412',
    customerName: 'Ananya Sharma',
    customerPhone: '+91 98450 11223',
    address: 'Apt 4B, Palm Grove Residency, Indiranagar',
    storeName: 'FreshBasket — Indiranagar 100ft',
    items: [
      { name: 'Hass Avocados (Ripe Pack)', qty: 2, price: 6.5, variant: 'Pack of 2' },
      { name: 'A2 Grass-Fed Whole Milk', qty: 1, price: 3.4, variant: '1 Litre' },
    ],
    total: 16.4,
    status: 'New',
    placedAt: '1 min ago',
    etaMins: 14,
    paymentMethod: 'UPI · Paid',
    otp: '4829',
  },
  {
    id: 'ORD-98409',
    customerName: 'Vikram Deshmukh',
    customerPhone: '+91 99001 44556',
    address: '21, 12th Main, HAL 2nd Stage',
    storeName: 'FreshBasket — Indiranagar 100ft',
    items: [
      { name: 'Free-Range Brown Eggs', qty: 1, price: 4.2, variant: '12 Eggs' },
      { name: 'Country Sourdough Loaf', qty: 1, price: 5.75, variant: 'Thick Sliced' },
    ],
    total: 9.95,
    status: 'Preparing',
    placedAt: '6 mins ago',
    etaMins: 11,
    paymentMethod: 'Card ·••4242',
    otp: '7310',
    riderName: 'Karthik Gowda',
  },
  {
    id: 'ORD-98404',
    customerName: 'Priya Menon',
    customerPhone: '+91 97412 88990',
    address: '84, 5th Cross, Domlur Layout',
    storeName: 'FreshBasket — Indiranagar 100ft',
    items: [
      { name: 'Single-Origin Cold Brew', qty: 2, price: 5.5, variant: 'Oat Milk Latte' },
    ],
    total: 11.0,
    status: 'Ready',
    placedAt: '11 mins ago',
    etaMins: 7,
    paymentMethod: 'Quickery Wallet',
    otp: '1904',
    riderName: 'Imran Pasha',
  },
  {
    id: 'ORD-98390',
    customerName: 'Neha Kulkarni',
    customerPhone: '+91 98862 77119',
    address: '302, Cedar Heights, Indiranagar',
    storeName: 'FreshBasket — Indiranagar 100ft',
    items: [{ name: 'A2 Grass-Fed Whole Milk', qty: 2, price: 3.4 }],
    total: 6.8,
    status: 'Delivered',
    placedAt: '42 mins ago',
    etaMins: 0,
    paymentMethod: 'UPI · Paid',
    otp: '5512',
    riderName: 'Karthik Gowda',
  },
  {
    id: 'ORD-98371',
    customerName: 'Rahul Verma',
    customerPhone: '+91 96111 33442',
    address: '19, Whitefield Main Rd',
    storeName: 'FreshBasket — Indiranagar 100ft',
    items: [{ name: 'Mahabaleshwar Strawberries', qty: 2, price: 4.9 }],
    total: 9.8,
    status: 'Cancelled',
    placedAt: '2 hours ago',
    etaMins: 0,
    paymentMethod: 'Card · Refunded',
    otp: '0000',
  },
];
