# JACKY-SAAS — Complete UI/UX Design System & Interactive Prototype

A unified, navigable frontend UI/UX design ecosystem covering all four hyperlocal commerce applications on a single cohesive design foundation.

> **Design Only Notice:** This workspace contains the frontend UI/UX design system, screen architecture, and interactive preview data only. No backend APIs, NestJS services, Prisma schemas, or authentication logic are modified or implemented.

## Included Products (105 Interactive Screens)

1. **Unified Design System** (`#design-system`)
   - Per-app accent identities (`Admin Indigo`, `Merchant Emerald`, `Customer Coral`, `Delivery High-Vis Amber`), neutral slate surfaces, semantic tokens, typography scale (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), 4px spacing grid, reusable components, and state matrix (`Loading`, `Empty`, `Error`, `Success`).
2. **Jacky Admin — Platform Control Panel** (`#admin/dashboard`)
   - 22 screens & modules: Login, MFA, Recovery Code, Main Dashboard, Platform Analytics, Merchant Management, Registration Requests, Merchant Details & Approval/Rejection Modals, Store Management & Details, Customer Management, Delivery Partner Management, Admin Users, Roles & Permissions, Security Activity, Audit Logs, Notifications, Commissions, Subscription Plans, Platform Settings, Profile.
3. **Merchant / Store Panel** (`#merchant/dashboard`)
   - 32 screens: Login, Onboarding, Business Profile, Store Selection, Store Dashboard, Store Profile, Timings, Operating Status, Branches, Employees, Invitations, Roles, Product Catalogue, Create/Edit Product, Categories, Variants, Add-ons, Inventory Dashboard, Stock Adjustment, Low Stock, Pricing, Discounts, Incoming Orders, Order Details, Order Preparation, Order History, Cancellations, Earnings, Reports, Notifications, Store Settings.
4. **Quickery Customer App** (`#customer/home`)
   - 31 screens (Mobile-first PWA + Responsive Desktop toggle): Splash, Welcome, Login, Phone OTP, Location Permission, Address Selection, Home Screen, Store Discovery, Category Browsing, Search, Search Results, Filters, Store Details, Product Listing, Product Details, Variants, Add-ons, Cart, Address Management, Checkout, Payment Selection, Order Confirmation, Live Order Tracking, Order History, Order Details, Cancellation UI, Refund Status, Wishlist (scope-toggleable), Profile, Settings, Help & Support.
5. **Quickery Delivery App** (`#delivery/dashboard`)
   - 20 screens (Mobile-first Rider UI + Outdoor High-Contrast toggle): Rider Login, Profile Setup, KYC, Availability Dashboard, Online/Offline Toggle, Incoming Delivery Request, Assignment Details, Accepted Deliveries, Pickup Details, Pickup Verification, Navigation/Route Screen, Customer Delivery Details, Delivery OTP Verification, Proof of Delivery, Failed Delivery, Delivery History, Earnings Dashboard, Payout History, Rider Profile, Help & Support.

## Running Locally

```bash
pnpm install
pnpm dev
```

Use the top **JACKY-SAAS Switcher Bar** or press **`⌘K` / `Ctrl+K`** to jump directly to any of the 105 screens or toggle simulated **Loading / Empty / Error** UI states.
