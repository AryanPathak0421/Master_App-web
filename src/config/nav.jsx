import {
  Home, Users, Siren, UtensilsCrossed, ShoppingBag, ShoppingCart, Luggage,
  PartyPopper, Heart, Store, Map, Activity, User, MessageCircle, Wallet, Shield,
  LayoutDashboard, UserCog, KeyRound, Building2, Megaphone, FileText, Bell,
  Settings, ScrollText, Utensils, Tag, Truck, CalendarDays, HandCoins, BadgeIndianRupee,
} from 'lucide-react'

export const memberNav = [
  { to: '/app', label: 'Home', icon: Home, end: true },
  { to: '/app/community', label: 'Community', icon: Users },
  { to: '/app/sos', label: 'SOS & Help', icon: Siren, accent: 'danger' },
  { to: '/app/food', label: 'Yummy Tummy', icon: UtensilsCrossed },
  { to: '/app/marketplace', label: 'Buy & Sell', icon: ShoppingBag },
  { to: '/app/market-run', label: 'Market Run', icon: ShoppingCart },
  { to: '/app/luggage', label: 'Share Luggage', icon: Luggage },
  { to: '/app/parties', label: 'Neighbour Parties', icon: PartyPopper },
  { to: '/app/bestie', label: 'Bestie Corner', icon: Heart },
  { to: '/app/businesses', label: 'Local Businesses', icon: Store },
  { to: '/app/map', label: 'Nearby Map', icon: Map },
  { to: '/app/cart', label: 'Cart & Checkout', icon: ShoppingBag },
  { to: '/app/activity', label: 'My Activity', icon: Activity },
  { to: '/app/profile', label: 'Profile', icon: User },
]

// most-used destinations for the mobile bottom bar
export const mobileNav = [
  { to: '/app', label: 'Home', icon: Home, end: true },
  { to: '/app/food', label: 'Food', icon: UtensilsCrossed },
  { to: '/app/sos', label: 'SOS', icon: Siren, center: true },
  { to: '/app/chat', label: 'Chat', icon: MessageCircle },
  { to: '/app/profile', label: 'Profile', icon: User },
]

export const adminNav = [
  { section: 'Overview', items: [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  ]},
  { section: 'People', items: [
    { to: '/admin/users', label: 'User Management', icon: Users },
    { to: '/admin/roles', label: 'Roles & Permissions', icon: KeyRound },
    { to: '/admin/cities', label: 'City / Zone / Area', icon: Building2 },
  ]},
  { section: 'Modules', items: [
    { to: '/admin/community', label: 'Community', icon: Users },
    { to: '/admin/sos', label: 'SOS Monitor', icon: Siren },
    { to: '/admin/food', label: 'Food', icon: Utensils },
    { to: '/admin/marketplace', label: 'Buy & Sell', icon: Tag },
    { to: '/admin/market-run', label: 'Market Run', icon: ShoppingCart },
    { to: '/admin/luggage', label: 'Share Luggage', icon: Truck },
    { to: '/admin/parties', label: 'Parties', icon: CalendarDays },
    { to: '/admin/bestie', label: 'Bestie', icon: Heart },
    { to: '/admin/businesses', label: 'Business', icon: Store },
  ]},
  { section: 'Revenue', items: [
    { to: '/admin/finance', label: 'Payments & Finance', icon: BadgeIndianRupee },
    { to: '/admin/revenue', label: 'Ads & Revenue', icon: HandCoins },
  ]},
  { section: 'System', items: [
    { to: '/admin/notifications', label: 'Notifications', icon: Bell },
    { to: '/admin/config', label: 'Platform Config', icon: Settings },
    { to: '/admin/audit', label: 'Audit Logs', icon: ScrollText },
  ]},
]
