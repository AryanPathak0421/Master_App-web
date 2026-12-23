import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import MemberLayout from './layouts/MemberLayout'
import AdminLayout from './layouts/AdminLayout'

const Landing = lazy(() => import('./pages/Landing'))
const Onboarding = lazy(() => import('./pages/auth/Onboarding'))

// Member modules
const Home = lazy(() => import('./pages/Home'))
const Community = lazy(() => import('./pages/community/Community'))
const SOS = lazy(() => import('./pages/sos/SOS'))
const Food = lazy(() => import('./pages/food/Food'))
const FoodDetail = lazy(() => import('./pages/food/FoodDetail'))
const Marketplace = lazy(() => import('./pages/marketplace/Marketplace'))
const ListingDetail = lazy(() => import('./pages/marketplace/ListingDetail'))
const MarketRun = lazy(() => import('./pages/market-run/MarketRun'))
const Luggage = lazy(() => import('./pages/luggage/Luggage'))
const Parties = lazy(() => import('./pages/parties/Parties'))
const Bestie = lazy(() => import('./pages/bestie/Bestie'))
const Businesses = lazy(() => import('./pages/businesses/Businesses'))
const BusinessDetail = lazy(() => import('./pages/businesses/BusinessDetail'))
const Cart = lazy(() => import('./pages/cart/Cart'))
const OrderDetail = lazy(() => import('./pages/orders/OrderDetail'))
const NearbyMap = lazy(() => import('./pages/nearby/NearbyMap'))
const Activity = lazy(() => import('./pages/Activity'))
const Profile = lazy(() => import('./pages/Profile'))
const Chat = lazy(() => import('./pages/chat/Chat'))
const Create = lazy(() => import('./pages/Create'))
const Payments = lazy(() => import('./pages/payments/Payments'))
const Safety = lazy(() => import('./pages/safety/Safety'))

// Admin
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'))
const AdminUsers = lazy(() => import('./pages/admin/Users'))
const AdminRoles = lazy(() => import('./pages/admin/Roles'))
const AdminCities = lazy(() => import('./pages/admin/Cities'))
const AdminModule = lazy(() => import('./pages/admin/ModuleManager'))
const AdminSos = lazy(() => import('./pages/admin/SosMonitor'))
const AdminFinance = lazy(() => import('./pages/admin/Finance'))
const AdminRevenue = lazy(() => import('./pages/admin/Revenue'))
const AdminNotifications = lazy(() => import('./pages/admin/Notifications'))
const AdminConfig = lazy(() => import('./pages/admin/Config'))
const AdminAudit = lazy(() => import('./pages/admin/Audit'))

function Loader() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-primary/20 border-t-primary" />
    </div>
  )
}

function ScrollTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollTop />
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/onboarding" element={<Onboarding />} />

          <Route path="/app" element={<MemberLayout />}>
            <Route index element={<Home />} />
            <Route path="community" element={<Community />} />
            <Route path="sos" element={<SOS />} />
            <Route path="food" element={<Food />} />
            <Route path="food/:id" element={<FoodDetail />} />
            <Route path="marketplace" element={<Marketplace />} />
            <Route path="marketplace/:id" element={<ListingDetail />} />
            <Route path="market-run" element={<MarketRun />} />
            <Route path="luggage" element={<Luggage />} />
            <Route path="parties" element={<Parties />} />
            <Route path="bestie" element={<Bestie />} />
            <Route path="businesses" element={<Businesses />} />
            <Route path="businesses/:id" element={<BusinessDetail />} />
            <Route path="cart" element={<Cart />} />
            <Route path="orders/:id" element={<OrderDetail />} />
            <Route path="map" element={<NearbyMap />} />
            <Route path="activity" element={<Activity />} />
            <Route path="profile" element={<Profile />} />
            <Route path="chat" element={<Chat />} />
            <Route path="create" element={<Create />} />
            <Route path="payments" element={<Payments />} />
            <Route path="safety" element={<Safety />} />
          </Route>

          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="roles" element={<AdminRoles />} />
            <Route path="cities" element={<AdminCities />} />
            <Route path="community" element={<AdminModule moduleKey="community" />} />
            <Route path="sos" element={<AdminSos />} />
            <Route path="food" element={<AdminModule moduleKey="food" />} />
            <Route path="marketplace" element={<AdminModule moduleKey="marketplace" />} />
            <Route path="market-run" element={<AdminModule moduleKey="market-run" />} />
            <Route path="luggage" element={<AdminModule moduleKey="luggage" />} />
            <Route path="parties" element={<AdminModule moduleKey="parties" />} />
            <Route path="bestie" element={<AdminModule moduleKey="bestie" />} />
            <Route path="businesses" element={<AdminModule moduleKey="businesses" />} />
            <Route path="finance" element={<AdminFinance />} />
            <Route path="revenue" element={<AdminRevenue />} />
            <Route path="notifications" element={<AdminNotifications />} />
            <Route path="config" element={<AdminConfig />} />
            <Route path="audit" element={<AdminAudit />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  )
}
