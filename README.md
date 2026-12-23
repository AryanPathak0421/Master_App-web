# Appzeto — Hyperlocal Community Platform (Web UI)

A premium, fully-responsive React web UI for the Hyperlocal Community, Social Networking
& Marketplace Platform described in `Hyperlocal_Platform_SOW_Developer.pdf`.

Two experiences share one design system:
- **Member / Community website** — `/app/*` (+ marketing landing `/` and onboarding `/onboarding`)
- **Super Admin Panel** — `/admin/*`

## Tech stack
- **React 18** + **Vite 5**
- **React Router 6** (lazy-loaded, code-split routes)
- **Tailwind CSS 3** (design tokens in `tailwind.config.js`)
- **Recharts** (admin analytics)
- **lucide-react** (icons)

## Getting started
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build
npm run preview   # preview the build
```

## Project structure
```
src/
  components/
    ui/            Button, Badge, Avatar, Modal, Drawer, Toast, Tabs, Table,
                   Form controls, PageHeader, Misc (SearchBar, EmptyState,
                   Skeleton, Pagination, Progress, Stat)
    cards/         PostCard, PostComposer
    navigation/    LocationSelector, NotificationPanel, RightRail
  layouts/         MemberLayout (top nav + sidebar + right rail + mobile bottom nav),
                   AdminLayout (SaaS shell)
  pages/
    auth/          Onboarding (Module 1)
    community/ sos/ food/ marketplace/ market-run/ luggage/ parties/
    bestie/ businesses/ nearby/ chat/ payments/ safety/   (Modules 2–14)
    admin/         Dashboard, Users, Roles, Cities, ModuleManager (config-driven),
                   SosMonitor, Finance, Revenue, Notifications, Config, Audit (Phase 5)
  context/         AppContext (user, neighbourhood, saved items, radius, business mode)
  config/          nav.jsx (member + admin navigation)
  mock/            data.js  ← see below
  lib/             cn.js (class merge, inr(), timeAgo(), initials())
```

## 15 member modules (SOW §5)
1. Location-Based Registration — `/onboarding`
2. Neighbourhood Community — `/app/community`
3. Instant Requirement & SOS — `/app/sos`
4. Yummy Tummy food marketplace — `/app/food` (incl. Chef mode)
5. Buy & Sell marketplace — `/app/marketplace`
6. Market Run — `/app/market-run`
7. Share Luggage & Travel Courier — `/app/luggage`
8. Neighbour Parties — `/app/parties`
9. My Bestie Corner — `/app/bestie`
10. Local Business & Service Listings — `/app/businesses` (incl. Business Mode)
11. Interactive Map Discovery — `/app/map`
12. Real-Time Communication — `/app/chat`
13. Payments & Transactions — `/app/payments`
14. Trust & Safety — `/app/safety`
15. Super Admin Panel — `/admin`

## Mock data & backend integration
`src/mock/data.js` is a **clearly-isolated development adapter** that stands in for the
REST backend so the UI can be previewed without live services. No commission %, fees or
financial calculations are invented as truth — those values are expected from the
admin/backend config. To integrate the real backend, replace each export in `mock/data.js`
with API calls (add a `src/services/` or `src/api/` layer) and feed the same shapes into
the components. No component hard-codes data in place of an API contract.

## Design system
- Primary `#5936D9` (royal purple), Secondary `#FF7A21` (vibrant orange),
  Success `#16A36A`, Warning `#E9A23B`, Danger `#E5484D` (emergency).
- Purple = primary nav & actions, orange = highlights, green = success, red = emergency.
- Font: Plus Jakarta Sans. Consistent spacing, radius, shadows and interaction states.

## Responsiveness
Fully responsive from 320px to 1920px. Sidebars collapse into drawers, tables become
cards on mobile, the member site uses a bottom navigation bar, dialogs become bottom
sheets, and there is no horizontal page overflow.

> Demo UI. © 2026 BudgetAddaa E-Commerce Services Pvt. Ltd. (Appzeto).
