/**
 * ============================================================================
 *  MOCK DATA ADAPTER  —  DEVELOPMENT / PREVIEW ONLY
 * ----------------------------------------------------------------------------
 *  This module is a clearly-isolated frontend mock layer. It stands in for the
 *  platform's REST backend so the UI can be previewed without live services.
 *  Replace each export with a real API call (see src/services/*) during
 *  backend integration. No business/financial values are invented as truth —
 *  commission %, fees, etc. are expected from the admin/backend config.
 * ============================================================================
 */

export const currentUser = {
  id: 'u_me',
  name: 'Aarav Sharma',
  bio: 'Coffee lover • Weekend cyclist • Here to help neighbours',
  verified: true,
  trustScore: 92,
  rating: 4.8,
  area: 'Koregaon Park',
  joined: 'Mar 2026',
  interests: ['Food', 'Fitness', 'Community', 'Pets'],
  roles: ['Member', 'Chef'],
}

export const neighbourhoods = [
  { id: 'n1', name: 'Koregaon Park', city: 'Pune', zone: 'East Zone', members: 12480, active: 342, pin: '411001' },
  { id: 'n2', name: 'Baner', city: 'Pune', zone: 'West Zone', members: 9870, active: 210, pin: '411045' },
  { id: 'n3', name: 'Viman Nagar', city: 'Pune', zone: 'East Zone', members: 8120, active: 180, pin: '411014' },
  { id: 'n4', name: 'Kothrud', city: 'Pune', zone: 'West Zone', members: 15230, active: 410, pin: '411038' },
]

const names = ['Riya Kapoor', 'Sneha Mehta', 'Arjun Patel', 'Kavya Nair', 'Rohan Desai', 'Ananya Iyer', 'Vikram Rao', 'Meera Joshi', 'Karan Singh', 'Priya Verma', 'Dev Malhotra', 'Isha Gupta']
const pick = (a, i) => a[i % a.length]

/* ----------------------------- COMMUNITY ----------------------------- */
export const communityPosts = [
  {
    id: 'p1', author: 'Society Office', verified: true, category: 'Notices', type: 'Announcement',
    distance: '—', time: 120, pinned: true,
    content: 'Water supply will be off tomorrow 2 PM – 5 PM for tank cleaning. Please store water in advance.',
    likes: 24, comments: 9, saved: false,
  },
  {
    id: 'p2', author: 'Aman K.', verified: true, category: 'Discussions', type: 'Question',
    distance: '400 m', time: 180,
    content: 'Can anyone suggest a reliable plumber near Lane 5? Urgent leakage issue in the kitchen.',
    likes: 24, comments: 9, saved: false, tag: 'Recommend',
  },
  {
    id: 'p3', author: 'Sneha M.', verified: false, category: 'Events', type: 'Event',
    distance: '1.1 km', time: 150,
    content: 'Weekend clean-up drive at 8 AM this Sunday near the riverside park. Join in — gloves and bags provided!',
    likes: 58, comments: 21, saved: true, image: '/images/post-community.jpg', event: { date: 'Sun, 28 Dec', going: 34 },
  },
  {
    id: 'p4', author: 'Rohan Desai', verified: true, category: 'Lost & Found', type: 'Image',
    distance: '650 m', time: 300,
    content: 'Found a set of keys with a blue Maruti keychain near the main gate. DM to claim.',
    likes: 12, comments: 5, saved: false, image: '/images/hero-neighbourhood.jpg',
  },
  {
    id: 'p5', author: 'Kavya Nair', verified: true, category: 'Discussions', type: 'Poll',
    distance: '800 m', time: 420,
    content: 'Should we organise a monthly flea market in the community hall?',
    likes: 41, comments: 18, saved: false,
    poll: [{ label: 'Yes, love it!', pct: 72 }, { label: 'Maybe later', pct: 20 }, { label: 'No', pct: 8 }],
  },
]
export const communityCategories = ['All', 'Notices', 'Discussions', 'Events', 'Lost & Found']
export const peopleNearby = names.slice(0, 5).map((n, i) => ({
  id: 'pn' + i, name: n, distance: `${(i + 2) * 120} m`, mutual: i + 1, verified: i % 2 === 0,
}))

/* ------------------------------- SOS -------------------------------- */
export const sosCategories = [
  'Hospital support', 'Vehicle assistance', 'Companion / attendant', 'Admission assistance',
  'Blood donor appeal', 'Groceries', 'Late-night essentials', 'Household items', 'Other',
]
export const sosRequests = [
  {
    id: 's1', title: 'Need a vehicle to reach hospital', category: 'Vehicle assistance',
    urgency: 'Emergency', distance: '300 m', time: 2, expiresIn: '14:20', tip: 0,
    requester: 'Aman K.', status: 'Posted', helpers: 3,
    description: 'My father needs to reach Ruby Hall urgently. Anyone with a car nearby?',
  },
  {
    id: 's2', title: 'Milk packet (500 ml)', category: 'Late-night essentials',
    urgency: 'Normal', distance: '450 m', time: 6, expiresIn: '28:05', tip: 30,
    requester: 'Priya V.', status: 'Matched', helpers: 2,
    description: 'Ran out of milk for the baby. Any shop open nearby, happy to pay + tip.',
  },
  {
    id: 's3', title: 'Gas lighter / candles', category: 'Household items',
    urgency: 'Urgent', distance: '700 m', time: 9, expiresIn: '41:10', tip: 40,
    requester: 'Dev M.', status: 'Posted', helpers: 1,
    description: 'Power cut — need any 2 pieces. Will collect or pay for delivery.',
  },
  {
    id: 's4', title: 'B+ blood donor needed', category: 'Blood donor appeal',
    urgency: 'Emergency', distance: '1.2 km', time: 15, expiresIn: '02:00:00', tip: 0,
    requester: 'Meera J.', status: 'On the Way', helpers: 5,
    description: 'Urgent requirement at Sahyadri Hospital. 2 units B+ needed by evening.',
  },
]
export const sosStatusFlow = ['Posted', 'Matched', 'On the Way', 'Delivered / Reached', 'Completed']

/* --------------------------- YUMMY TUMMY ---------------------------- */
export const foodCategories = ['All', 'Free', 'Paid', 'Veg', 'Non-veg', 'Snacks', 'Desserts', 'North Indian', 'South Indian']
export const foodListings = [
  { id: 'f1', dish: 'Homemade Rajma Chawal', chef: 'Sunita Aunty', level: 'Gold', distance: '400 m', diet: 'Veg', plates: 12, price: 80, prepTime: '30 min', readyBy: '6:30 PM', expiry: '8:30 PM', rating: 4.9, reviews: 128, free: false, image: '/images/food-rajma.jpg' },
  { id: 'f2', dish: 'Party Pulao (surplus)', chef: 'Mehta Family', level: 'Silver', distance: '620 m', diet: 'Veg', plates: 20, price: 0, prepTime: '—', readyBy: 'Now', expiry: '9:00 PM', rating: 4.6, reviews: 54, free: true, image: '/images/banner-food.jpg' },
  { id: 'f3', dish: 'Chicken Biryani', chef: 'Imran Khan', level: 'Gold', distance: '900 m', diet: 'Non-veg', plates: 8, price: 160, prepTime: '45 min', readyBy: '7:30 PM', expiry: '10:00 PM', rating: 4.8, reviews: 212, free: false, image: '/images/food-biryani.jpg' },
  { id: 'f4', dish: 'Besan Ladoo (Jain)', chef: 'Neha Bakes', level: 'Bronze', distance: '1.1 km', diet: 'Jain', plates: 15, price: 40, prepTime: '—', readyBy: 'Now', expiry: 'Tomorrow', rating: 4.7, reviews: 36, free: false, image: '/images/food-ladoo.jpg' },
  { id: 'f5', dish: 'Masala Dosa Batter', chef: 'Lakshmi R.', level: 'Silver', distance: '1.4 km', diet: 'Veg', plates: 10, price: 60, prepTime: '15 min', readyBy: '8:00 AM', expiry: 'Tomorrow', rating: 4.5, reviews: 41, free: false, image: '/images/food-dosa.jpg' },
  { id: 'f6', dish: 'Leftover Dal & Roti', chef: 'Joshi Family', level: 'Bronze', distance: '500 m', diet: 'Veg', plates: 6, price: 0, prepTime: '—', readyBy: 'Now', expiry: '8:00 PM', rating: 4.3, reviews: 12, free: true, image: '/images/banner-food.jpg' },
]

/* ---------------------------- BUY & SELL ---------------------------- */
export const marketplaceCategories = ['All', 'Furniture', 'Mobiles', 'Electronics', 'Cycles', 'Vehicles', 'Books', 'Kids', 'Home appliances', 'Fashion']
export const marketplaceListings = [
  { id: 'm1', title: 'Study table with chair', price: 2500, condition: 'Like New', distance: '600 m', seller: 'Riya Kapoor', verified: true, time: 60, category: 'Furniture', negotiable: true, image: '/images/banner-marketplace.jpg' },
  { id: 'm2', title: 'iPhone 13 (128 GB)', price: 38000, condition: 'Used', distance: '1.2 km', seller: 'Arjun Patel', verified: true, time: 180, category: 'Mobiles', negotiable: true, image: '/images/item-phone.jpg' },
  { id: 'm3', title: 'Hero Sprint cycle', price: 4200, condition: 'Used', distance: '800 m', seller: 'Rohan Desai', verified: false, time: 240, category: 'Cycles', negotiable: false, image: '/images/item-cycle.jpg' },
  { id: 'm4', title: 'Microwave oven (Samsung)', price: 3500, condition: 'Like New', distance: '1.5 km', seller: 'Meera Joshi', verified: true, time: 300, category: 'Home appliances', negotiable: true, image: '/images/banner-marketplace.jpg' },
  { id: 'm5', title: 'Kids bunk bed', price: 7000, condition: 'Used', distance: '2.1 km', seller: 'Priya Verma', verified: true, time: 420, category: 'Kids', negotiable: true, image: '/images/banner-marketplace.jpg' },
  { id: 'm6', title: 'Engineering textbooks (set)', price: 900, condition: 'Used', distance: '450 m', seller: 'Karan Singh', verified: false, time: 90, category: 'Books', negotiable: true, image: '/images/banner-marketplace.jpg' },
  { id: 'm7', title: 'LED TV 42"', price: 11000, condition: 'Like New', distance: '1.8 km', seller: 'Dev Malhotra', verified: true, time: 520, category: 'Electronics', negotiable: false, image: '/images/item-phone.jpg' },
  { id: 'm8', title: 'Office chair (ergonomic)', price: 3200, condition: 'New', distance: '950 m', seller: 'Isha Gupta', verified: true, time: 30, category: 'Furniture', negotiable: true, image: '/images/banner-marketplace.jpg' },
]

/* ---------------------------- MARKET RUN ---------------------------- */
export const marketRuns = [
  { id: 'r1', runner: 'Sabzi Mandi run', person: 'Rahul S.', destination: 'Mandai Market', leaving: '5:00 PM', back: '6:30 PM', slots: 4, used: 2, rating: 4.7, fee: 50 },
  { id: 'r2', runner: 'Big Bazaar trip', person: 'Neha T.', destination: 'Phoenix Mall', leaving: '6:00 PM', back: '8:00 PM', slots: 5, used: 1, rating: 4.9, fee: 80 },
  { id: 'r3', runner: 'Local kirana', person: 'Vikram R.', destination: 'Camp Area', leaving: '4:30 PM', back: '5:30 PM', slots: 3, used: 3, rating: 4.4, fee: 40 },
]
export const marketRunStatus = ['Requested', 'Accepted', 'Shopping', 'Bill Uploaded', 'Out for Handover', 'Completed']

/* -------------------------- SHARE LUGGAGE --------------------------- */
export const luggageTrips = [
  { id: 'l1', traveller: 'Rahul S.', from: 'Pune (PNQ)', to: 'Delhi (DEL)', date: '29 Dec', mode: 'Flight', capacity: '5 kg', price: 250, kyc: true, rating: 4.8 },
  { id: 'l2', traveller: 'Ananya I.', from: 'Pune', to: 'Mumbai', date: '27 Dec', mode: 'Train', capacity: '8 kg', price: 150, kyc: true, rating: 4.9 },
  { id: 'l3', traveller: 'Vikram R.', from: 'Pune', to: 'Bangalore', date: '30 Dec', mode: 'Flight', capacity: '3 kg', price: 400, kyc: false, rating: 4.5 },
]
export const luggageStatus = ['Booked', 'Picked Up', 'In Transit', 'Reached City', 'Delivered']

/* ---------------------------- PARTIES ------------------------------- */
export const parties = [
  { id: 'e1', name: 'Rooftop BBQ & Music Night', host: 'Karan Singh', date: 'Sat, 27 Dec', time: '7:00 PM', area: 'Koregaon Park', joined: 18, seats: 25, fee: 300, type: 'Paid', verified: true, image: '/images/banner-parties.jpg' },
  { id: 'e2', name: 'Sunday Potluck Brunch', host: 'Meera Joshi', date: 'Sun, 28 Dec', time: '11:00 AM', area: 'Baner', joined: 9, seats: 15, fee: 0, type: 'Potluck', verified: true, image: '/images/banner-food.jpg' },
  { id: 'e3', name: 'Board Games Evening', host: 'Dev Malhotra', date: 'Fri, 26 Dec', time: '6:00 PM', area: 'Viman Nagar', joined: 6, seats: 10, fee: 0, type: 'Free', verified: false, image: '/images/hero-neighbourhood.jpg' },
  { id: 'e4', name: 'New Year Terrace Party', host: 'Riya Kapoor', date: 'Wed, 31 Dec', time: '9:00 PM', area: 'Kothrud', joined: 42, seats: 60, fee: 800, type: 'Paid', verified: true, image: '/images/banner-parties.jpg' },
]

/* ----------------------------- BESTIE ------------------------------- */
export const besties = [
  { id: 'b1', name: 'Sneha Mehta', months: 3, status: 'Bestie', interactions: 48 },
  { id: 'b2', name: 'Arjun Patel', months: 3, status: 'Bestie', interactions: 36 },
  { id: 'b3', name: 'Kavya Nair', months: 2, status: 'Almost', progress: 66, interactions: 22 },
  { id: 'b4', name: 'Rohan Desai', months: 1, status: 'Almost', progress: 33, interactions: 11 },
]

/* ---------------------------- BUSINESS ------------------------------ */
export const businessCategories = ['All', 'Grocery stores', 'Vegetable vendors', 'Restaurants', 'Salons', 'Electricians', 'Plumbers', 'Tutors', 'Other services']
export const businesses = [
  { id: 'bz1', name: 'Fresh Mart Grocery', category: 'Grocery stores', distance: '300 m', rating: 4.6, reviews: 234, open: true, promoted: true, plan: 'Gold', image: '/images/biz-grocery.jpg' },
  { id: 'bz2', name: 'Green Leaf Veggies', category: 'Vegetable vendors', distance: '450 m', rating: 4.4, reviews: 88, open: true, promoted: false, plan: 'Free', image: '/images/biz-grocery.jpg' },
  { id: 'bz3', name: 'Style Studio Salon', category: 'Salons', distance: '700 m', rating: 4.8, reviews: 156, open: false, promoted: true, plan: 'Silver', image: '/images/hero-neighbourhood.jpg' },
  { id: 'bz4', name: 'QuickFix Electricals', category: 'Electricians', distance: '1.1 km', rating: 4.5, reviews: 42, open: true, promoted: false, plan: 'Free', image: '/images/hero-neighbourhood.jpg' },
  { id: 'bz5', name: 'Spice Garden Restaurant', category: 'Restaurants', distance: '850 m', rating: 4.7, reviews: 310, open: true, promoted: true, plan: 'Gold', image: '/images/banner-food.jpg' },
  { id: 'bz6', name: 'Bright Minds Tutorials', category: 'Tutors', distance: '1.3 km', rating: 4.9, reviews: 67, open: true, promoted: false, plan: 'Silver', image: '/images/banner-marketplace.jpg' },
]
export const businessPlans = [
  { name: 'Free', price: 0, features: ['Basic listing', 'Up to 5 catalogue items', 'Customer enquiries'] },
  { name: 'Silver', price: 499, features: ['Everything in Free', 'Up to 30 items', 'Offers & promotions', 'Lead tracking'], popular: false },
  { name: 'Gold', price: 1499, features: ['Everything in Silver', 'Unlimited items', 'Featured placement', 'Priority support', 'Analytics'], popular: true },
]

/* ------------------------------- MAP -------------------------------- */
export const mapLayers = ['Food', 'Products', 'Businesses', 'Services', 'Active SOS', 'Market Runs', 'Luggage trips', 'Parties', 'Neighbours']
export const mapPins = [
  { id: 'mp1', type: 'Food', label: 'Rajma Chawal', x: 28, y: 35, meta: '₹80 • 400 m' },
  { id: 'mp2', type: 'Active SOS', label: 'Vehicle help', x: 62, y: 22, meta: 'Emergency • 300 m' },
  { id: 'mp3', type: 'Businesses', label: 'Fresh Mart', x: 45, y: 58, meta: '4.6 rated • 300 m' },
  { id: 'mp4', type: 'Products', label: 'Study table', x: 72, y: 66, meta: '₹2,500 • 600 m' },
  { id: 'mp5', type: 'Parties', label: 'Rooftop BBQ', x: 38, y: 74, meta: '27 Dec • 300' },
  { id: 'mp6', type: 'Market Runs', label: 'Mandai run', x: 55, y: 44, meta: '5 PM • 4 slots' },
  { id: 'mp7', type: 'Neighbours', label: 'Riya K.', x: 20, y: 62, meta: '400 m away' },
  { id: 'mp8', type: 'Food', label: 'Chicken Biryani', x: 80, y: 38, meta: '₹160 • 900 m' },
]

/* ------------------------------ CHAT -------------------------------- */
export const conversations = [
  { id: 'c1', name: 'Riya Kapoor', last: 'Is the study table still available?', time: 5, unread: 2, online: true, context: 'Study table • Buy & Sell' },
  { id: 'c2', name: 'Sunita Aunty', last: 'Order confirmed, ready by 6:30 PM', time: 32, unread: 0, online: true, context: 'Rajma Chawal • Yummy Tummy' },
  { id: 'c3', name: 'Rahul S.', last: 'I can carry up to 5 kg to Delhi', time: 120, unread: 0, online: false, context: 'PNQ → DEL • Share Luggage' },
  { id: 'c4', name: 'Aman K.', last: 'Thank you so much for the help!', time: 240, unread: 0, online: false, context: 'Vehicle help • SOS' },
]
export const chatMessages = [
  { id: 'cm1', from: 'them', text: 'Hi! Is the study table still available?', time: '2:14 PM' },
  { id: 'cm2', from: 'me', text: 'Yes it is! Good condition, barely used.', time: '2:16 PM' },
  { id: 'cm3', from: 'them', text: 'Great. Would you take ₹2,200?', time: '2:17 PM' },
  { id: 'cm4', from: 'them', type: 'offer', offer: { price: 2200, qty: 1, total: 2200, status: 'pending' }, time: '2:17 PM' },
  { id: 'cm5', from: 'me', text: 'Can do ₹2,400 — it comes with the chair too.', time: '2:20 PM' },
]

/* ------------------------- PAYMENTS / WALLET ------------------------ */
export const transactions = [
  { id: 'TXN10241', ref: 'Rajma Chawal order', amount: 80, commission: 8, net: 72, method: 'UPI', status: 'Successful', date: '23 Dec, 2:30 PM', type: 'Payment' },
  { id: 'TXN10239', ref: 'Study table sale', amount: 2400, commission: 0, net: 2400, method: 'Cash', status: 'Settled', date: '22 Dec, 5:10 PM', type: 'Earning' },
  { id: 'TXN10237', ref: 'Rooftop BBQ entry', amount: 300, commission: 15, net: 285, method: 'Card', status: 'Processing', date: '22 Dec, 11:00 AM', type: 'Payment' },
  { id: 'TXN10231', ref: 'Market Run tip', amount: 50, commission: 5, net: 45, method: 'UPI', status: 'Successful', date: '21 Dec, 6:45 PM', type: 'Payment' },
  { id: 'TXN10228', ref: 'Biryani refund', amount: 160, commission: 0, net: 160, method: 'UPI', status: 'Refunded', date: '20 Dec, 8:20 PM', type: 'Refund' },
  { id: 'TXN10224', ref: 'Food payout', amount: 1240, commission: 0, net: 1240, method: 'Bank', status: 'Settlement pending', date: '19 Dec, 9:00 AM', type: 'Payout' },
]
export const walletSummary = { balance: 1850, earnings: 4820, payouts: 3200, pending: 1240 }

/* --------------------------- NOTIFICATIONS -------------------------- */
export const notifications = [
  { id: 'nt1', type: 'sos', title: 'New SOS near you', body: 'Vehicle assistance needed • 300 m', time: 4, unread: true },
  { id: 'nt2', type: 'food', title: 'Order confirmed', body: 'Sunita Aunty confirmed your Rajma Chawal', time: 30, unread: true },
  { id: 'nt3', type: 'bestie', title: 'Bestie milestone reached', body: 'You & Sneha completed 3 months!', time: 180, unread: false },
  { id: 'nt4', type: 'market', title: 'Offer received', body: 'Riya offered ₹2,200 for your study table', time: 220, unread: false },
]

/* =========================== ADMIN DATA ============================= */
export const adminStats = [
  { label: 'Total members', value: '48,210', delta: '+6.4%', tone: 'primary', icon: 'users' },
  { label: 'Active members', value: '12,840', delta: '+3.1%', tone: 'success', icon: 'activity' },
  { label: 'New registrations', value: '1,204', delta: '+12.8%', tone: 'secondary', icon: 'userplus' },
  { label: 'Total businesses', value: '2,118', delta: '+2.2%', tone: 'primary', icon: 'store' },
  { label: 'Active food listings', value: '864', delta: '+8.0%', tone: 'warning', icon: 'utensils' },
  { label: 'Marketplace listings', value: '5,632', delta: '+4.5%', tone: 'primary', icon: 'tag' },
  { label: 'SOS requests (24h)', value: '142', delta: '-5.0%', tone: 'danger', icon: 'siren' },
  { label: 'Platform revenue', value: '₹8.4L', delta: '+9.7%', tone: 'success', icon: 'rupee' },
]
export const userGrowth = [
  { m: 'Jul', users: 18200, active: 6400 }, { m: 'Aug', users: 23100, active: 7900 },
  { m: 'Sep', users: 28400, active: 9200 }, { m: 'Oct', users: 34800, active: 10600 },
  { m: 'Nov', users: 41200, active: 11800 }, { m: 'Dec', users: 48210, active: 12840 },
]
export const revenueData = [
  { m: 'Jul', commission: 120000, subscriptions: 48000, ads: 22000 },
  { m: 'Aug', commission: 162000, subscriptions: 56000, ads: 31000 },
  { m: 'Sep', commission: 198000, subscriptions: 64000, ads: 38000 },
  { m: 'Oct', commission: 241000, subscriptions: 72000, ads: 44000 },
  { m: 'Nov', commission: 286000, subscriptions: 81000, ads: 52000 },
  { m: 'Dec', commission: 332000, subscriptions: 92000, ads: 61000 },
]
export const cityDistribution = [
  { name: 'Pune', value: 21400 }, { name: 'Mumbai', value: 12800 },
  { name: 'Bangalore', value: 8600 }, { name: 'Delhi', value: 5410 },
]
export const moduleUsage = [
  { name: 'Community', value: 92 }, { name: 'Buy & Sell', value: 78 }, { name: 'Yummy Tummy', value: 71 },
  { name: 'SOS', value: 64 }, { name: 'Market Run', value: 52 }, { name: 'Parties', value: 44 },
  { name: 'Luggage', value: 31 }, { name: 'Bestie', value: 58 },
]

export const adminUsers = names.map((n, i) => ({
  id: 'au' + i,
  name: n,
  phone: `+91 98${(76000000 + i * 12345).toString().slice(0, 8)}`,
  city: pick(['Pune', 'Mumbai', 'Bangalore', 'Delhi'], i),
  area: pick(['Koregaon Park', 'Baner', 'Andheri', 'Indiranagar'], i),
  verified: i % 3 !== 0,
  status: i % 5 === 0 ? 'Suspended' : 'Active',
  roles: i % 4 === 0 ? ['Member', 'Chef'] : i % 4 === 1 ? ['Member', 'Business'] : ['Member'],
  reports: i % 6 === 0 ? 2 : 0,
  joined: `${pick(['12 Nov', '03 Oct', '28 Sep', '15 Dec'], i)} 2026`,
}))

export const adminRoles = [
  { role: 'Super Admin', users: 2, scope: 'Platform-wide', desc: 'Full access to all cities, roles, settings, revenue and audit logs' },
  { role: 'City Admin', users: 8, scope: 'Single city', desc: 'Manages areas, businesses, listings, trips, parties and SOS for one city' },
  { role: 'Area Moderator', users: 46, scope: 'Assigned area', desc: 'Reviews reports, pins notices, hides content, warns members' },
  { role: 'Support Agent', users: 24, scope: 'Support queue', desc: 'Views users & orders, handles tickets, processes approved refunds' },
  { role: 'Finance Manager', users: 5, scope: 'Finance', desc: 'Transactions, commissions, settlements, refunds and financial reports' },
]
export const permissionModules = ['Community', 'SOS', 'Food', 'Buy & Sell', 'Market Run', 'Luggage', 'Parties', 'Bestie', 'Business', 'Finance', 'Settings']
export const permissionMatrix = {
  'Super Admin': ['Community', 'SOS', 'Food', 'Buy & Sell', 'Market Run', 'Luggage', 'Parties', 'Bestie', 'Business', 'Finance', 'Settings'],
  'City Admin': ['Community', 'SOS', 'Food', 'Buy & Sell', 'Market Run', 'Luggage', 'Parties', 'Bestie', 'Business'],
  'Area Moderator': ['Community', 'SOS', 'Food', 'Buy & Sell', 'Parties'],
  'Support Agent': ['Community', 'SOS', 'Food', 'Buy & Sell', 'Market Run', 'Luggage', 'Parties'],
  'Finance Manager': ['Finance'],
}

export const adminCities = [
  { id: 'ct1', name: 'Pune', zones: 4, areas: 38, members: 21400, moderators: 18, languages: ['English', 'Hindi', 'Marathi'], status: 'Active' },
  { id: 'ct2', name: 'Mumbai', zones: 6, areas: 52, members: 12800, moderators: 14, languages: ['English', 'Hindi', 'Marathi'], status: 'Active' },
  { id: 'ct3', name: 'Bangalore', zones: 5, areas: 44, members: 8600, moderators: 9, languages: ['English', 'Hindi', 'Kannada'], status: 'Active' },
  { id: 'ct4', name: 'Delhi', zones: 7, areas: 61, members: 5410, moderators: 6, languages: ['English', 'Hindi', 'Punjabi'], status: 'Beta' },
]

export const reportQueue = [
  { id: 'rp1', type: 'Post', reason: 'Spam / self-promotion', content: 'Buy cheap electronics DM now!!!', reporter: 'Riya K.', module: 'Community', time: 20, severity: 'low' },
  { id: 'rp2', type: 'Listing', reason: 'Prohibited item', content: 'Selling medicines strip', reporter: 'System flag', module: 'Buy & Sell', time: 45, severity: 'high' },
  { id: 'rp3', type: 'User', reason: 'Abusive behaviour', content: 'Repeated harassment in chat', reporter: 'Meera J.', module: 'Chat', time: 90, severity: 'high' },
  { id: 'rp4', type: 'Listing', reason: 'Duplicate listing', content: 'Same cycle posted 4 times', reporter: 'System flag', module: 'Buy & Sell', time: 180, severity: 'medium' },
]

export const adminSos = sosRequests.map((s, i) => ({
  ...s,
  area: pick(['Koregaon Park', 'Baner', 'Viman Nagar', 'Kothrud'], i),
  responseStatus: pick(['Matched', 'Searching', 'Fulfilled', 'On the Way'], i),
}))

export const settlements = [
  { id: 'st1', party: 'Sunita Aunty (Chef)', gross: 4820, commission: 482, net: 4338, status: 'Settlement pending', date: '23 Dec' },
  { id: 'st2', party: 'Fresh Mart (Business)', gross: 12400, commission: 620, net: 11780, status: 'Settled', date: '22 Dec' },
  { id: 'st3', party: 'Rahul S. (Runner)', gross: 1850, commission: 185, net: 1665, status: 'Settlement pending', date: '22 Dec' },
  { id: 'st4', party: 'Karan Singh (Host)', gross: 5400, commission: 540, net: 4860, status: 'Settled', date: '21 Dec' },
]

export const auditLogs = [
  { id: 'al1', admin: 'Super Admin', action: 'Updated commission rate', module: 'Finance', time: '23 Dec, 3:12 PM', from: '8%', to: '10%' },
  { id: 'al2', admin: 'City Admin — Pune', action: 'Suspended account', module: 'Users', time: '23 Dec, 1:40 PM', from: 'Active', to: 'Suspended' },
  { id: 'al3', admin: 'Area Moderator', action: 'Hid reported post', module: 'Community', time: '22 Dec, 7:05 PM', from: 'Visible', to: 'Hidden' },
  { id: 'al4', admin: 'Finance Manager', action: 'Approved refund', module: 'Finance', time: '22 Dec, 5:22 PM', from: 'Requested', to: 'Refunded' },
  { id: 'al5', admin: 'Super Admin', action: 'Added new city', module: 'Cities', time: '21 Dec, 11:10 AM', from: '—', to: 'Delhi (Beta)' },
]

export const revenueSources = [
  { name: 'Transaction commissions', value: 332000, configurable: true },
  { name: 'Business subscriptions', value: 92000, configurable: true },
  { name: 'PIN-code advertisements', value: 34000, configurable: true },
  { name: 'Premium marketplace listings', value: 18000, configurable: true },
  { name: 'Event / party listing fees', value: 14000, configurable: true },
  { name: 'Promoted posts', value: 9000, configurable: true },
  { name: 'Luggage fees', value: 7000, configurable: true },
  { name: 'Market Run fees', value: 5000, configurable: true },
]
