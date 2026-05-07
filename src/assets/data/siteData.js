// ============================================================
//  TRIPLE GYM — SITE DATA
// ============================================================

export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Programs', path: '/programs' },
  { label: 'Memberships', path: '/memberships' },
  { label: 'Locations', path: '/locations' },
  { label: 'Franchise', path: '/franchise' },
  { label: 'Contact', path: '/contact' },
];

export const WHY_CHOOSE_US = [
  {
    icon: '⚡',
    title: 'Elite Equipment',
    desc: 'State-of-the-art machines and free weights from leading brands — everything you need to maximize performance.',
  },
  {
    icon: '🏆',
    title: 'Championship Coaches',
    desc: 'Our certified trainers hold international credentials and have coached athletes to regional and national titles.',
  },
  {
    icon: '🔥',
    title: '24/7 Access',
    desc: 'Your schedule, your rules. Train whenever the drive hits with round-the-clock access at all branches.',
  },
  {
    icon: '💪',
    title: 'Science-Based Programs',
    desc: 'Every program is built on sports science principles — periodization, progressive overload, and recovery.',
  },
  {
    icon: '🥗',
    title: 'Nutrition Guidance',
    desc: 'Certified nutritionists create personalized meal plans tailored to your training goals and body type.',
  },
  {
    icon: '🌐',
    title: 'Community Network',
    desc: 'Join a thriving community of 15,000+ members across 8 branches. Your membership works everywhere.',
  },
];

export const PROGRAMS = [
  {
    id: 'strength',
    title: 'Strength Training',
    desc: 'Build raw power and muscle mass with structured progressive overload programs designed by elite coaches.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80',
    tag: 'POWERHOUSE',
    color: '#C9A84C',
  },
  {
    id: 'cardio',
    title: 'Cardio & Conditioning',
    desc: 'Blast calories and ignite your metabolism with high-energy cardio circuits and HIIT sessions.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    tag: 'BURN',
    color: '#E8C96A',
  },
  {
    id: 'crossfit',
    title: 'CrossFit',
    desc: 'Forge elite fitness through constantly varied, high-intensity functional movements in a team environment.',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&q=80',
    tag: 'INTENSITY',
    color: '#C9A84C',
  },
  {
    id: 'classes',
    title: 'Group Classes',
    desc: 'From yoga to boxing, our 30+ weekly group classes offer variety, community, and expert instruction.',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80',
    tag: 'COMMUNITY',
    color: '#E8C96A',
  },
  {
    id: 'pt',
    title: 'Personal Training',
    desc: 'One-on-one sessions with an elite coach — maximum accountability, maximum results, zero guesswork.',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80',
    tag: 'ELITE',
    color: '#C9A84C',
  },
];

export const TRAINERS = [
  {
    name: 'Karim El-Sayed',
    title: 'Head Strength Coach',
    certs: 'CSCS, NSCA-CPT',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&q=80',
    specialties: ['Powerlifting', 'Olympic Lifting', 'Hypertrophy'],
  },
  {
    name: 'Nour Hassan',
    title: 'CrossFit & Conditioning',
    certs: 'CF-L2, ACSM',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400&q=80',
    specialties: ['CrossFit', 'HIIT', 'Functional Training'],
  },
  {
    name: 'Layla Mansour',
    title: 'Yoga & Mobility Coach',
    certs: 'RYT-500, FMS',
    image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=400&q=80',
    specialties: ['Yoga', 'Mobility', 'Pilates'],
  },
  {
    name: 'Omar Fares',
    title: 'Nutrition & Body Recomp',
    certs: 'PN-2, CISSN',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    specialties: ['Fat Loss', 'Muscle Building', 'Sports Nutrition'],
  },
];

export const TESTIMONIALS = [
  {
    name: 'Ahmed Tarek',
    role: 'Member since 2021',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&q=80',
    text: "Triple completely changed my relationship with fitness. Within 8 months I lost 25kg and built more muscle than I thought possible. The coaches here don't just train you — they transform you.",
    stars: 5,
    result: '-25kg in 8 months',
  },
  {
    name: 'Sara Khalil',
    role: 'Premium Member',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80',
    text: "The group classes are unlike anything else in Cairo. The energy, the community, the coaching quality — I've been to gyms all over the world and Triple stands at the top.",
    stars: 5,
    result: 'Marathon finisher',
  },
  {
    name: 'Mohamed Salah',
    role: 'VIP Member',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
    text: "As a busy executive, I needed a gym that works around my schedule. 24/7 access, a dedicated PT, and the nutrition plan have helped me maintain peak performance while managing a demanding career.",
    stars: 5,
    result: 'Peak executive performance',
  },
  {
    name: 'Rana Ibrahim',
    role: 'CrossFit Member',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    text: "The CrossFit community at Triple is second to none. Coach Nour pushes you beyond what you think is possible. I've hit personal records I never imagined 6 months ago.",
    stars: 5,
    result: '3x PR in 6 months',
  },
];

export const MEMBERSHIP_PLANS = [
  {
    id: 'basic',
    name: 'Basic',
    price: '499',
    period: 'month',
    tagline: 'Start your journey',
    popular: false,
    features: [
      { label: 'Gym Access (6AM–10PM)', included: true },
      { label: 'Locker Room & Showers', included: true },
      { label: 'Free Weights & Machines', included: true },
      { label: 'Group Classes (2/week)', included: true },
      { label: 'Fitness Assessment', included: true },
      { label: 'Nutrition Consultation', included: false },
      { label: 'Personal Training Sessions', included: false },
      { label: '24/7 Access', included: false },
      { label: 'Multi-Branch Access', included: false },
      { label: 'Spa & Recovery Zone', included: false },
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '899',
    period: 'month',
    tagline: 'Most popular',
    popular: true,
    features: [
      { label: 'Gym Access (24/7)', included: true },
      { label: 'Locker Room & Showers', included: true },
      { label: 'Free Weights & Machines', included: true },
      { label: 'Unlimited Group Classes', included: true },
      { label: 'Fitness Assessment', included: true },
      { label: 'Nutrition Consultation', included: true },
      { label: '2 PT Sessions / month', included: true },
      { label: '24/7 Access', included: true },
      { label: 'Multi-Branch Access', included: false },
      { label: 'Spa & Recovery Zone', included: false },
    ],
  },
  {
    id: 'vip',
    name: 'VIP',
    price: '1,499',
    period: 'month',
    tagline: 'The ultimate experience',
    popular: false,
    features: [
      { label: 'Gym Access (24/7)', included: true },
      { label: 'Private Locker & Showers', included: true },
      { label: 'All Equipment Priority Access', included: true },
      { label: 'Unlimited Group Classes', included: true },
      { label: 'Monthly Fitness Assessment', included: true },
      { label: 'Monthly Nutrition Planning', included: true },
      { label: '8 PT Sessions / month', included: true },
      { label: '24/7 Access', included: true },
      { label: 'All Branches Access', included: true },
      { label: 'Spa & Recovery Zone', included: true },
    ],
  },
];

export const MEMBERSHIP_FAQ = [
  {
    q: 'Can I freeze my membership?',
    a: 'Yes! Premium and VIP members can freeze their membership for up to 2 months per year. Basic members can freeze for 1 month. Just visit the front desk or contact us online.',
  },
  {
    q: 'Is there a joining fee?',
    a: 'We currently offer a zero-joining-fee promotion for new members. This offer applies to all plans with a minimum 3-month commitment.',
  },
  {
    q: 'Can I switch between plans?',
    a: 'Absolutely. You can upgrade your plan at any time, and the price difference will be prorated. Downgrades take effect from the next billing cycle.',
  },
  {
    q: 'What happens if I miss a personal training session?',
    a: 'Sessions must be cancelled at least 24 hours in advance. Late cancellations or no-shows for Premium members result in session forfeiture. VIP members get one grace cancellation per month.',
  },
  {
    q: 'Do you offer corporate memberships?',
    a: "Yes! We have tailored corporate packages for companies with 5+ employees. Contact our corporate team for customized pricing and benefits.",
  },
  {
    q: 'Can I bring a guest?',
    a: 'Premium and VIP members can bring one guest per month for free. Additional guest passes are available for purchase at the front desk.',
  },
];

export const LOCATIONS = [
  {
    id: 1,
    name: 'Triple Zamalek',
    address: '15 Hassan Sabri St., Zamalek, Cairo',
    phone: '+20 2 2736 4455',
    email: 'zamalek@triplegym.com',
    hours: 'Mon–Fri: 6AM–12AM | Sat–Sun: 7AM–11PM',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700&q=80',
    lat: 30.0644,
    lng: 31.2196,
    features: ['Olympic Pool', 'Sauna & Steam', 'Juice Bar', 'CrossFit Box'],
  },
  {
    id: 2,
    name: 'Triple New Cairo',
    address: 'Fifth Settlement, 90th St., New Cairo',
    phone: '+20 2 2618 7733',
    email: 'newcairo@triplegym.com',
    hours: 'Mon–Fri: 5AM–1AM | Sat–Sun: 6AM–12AM',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=700&q=80',
    lat: 30.0138,
    lng: 31.4826,
    features: ['5,000 sqm Floor', 'Group Studio', 'Recovery Zone', 'Parking'],
  },
  {
    id: 3,
    name: 'Triple Sheikh Zayed',
    address: 'Entrance 3, Sheikh Zayed City, 6th October',
    phone: '+20 2 3854 2211',
    email: 'zayed@triplegym.com',
    hours: 'Open 24/7',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=700&q=80',
    lat: 30.0444,
    lng: 30.9782,
    features: ['24/7 Access', 'Indoor Track', 'Spin Studio', 'Crèche'],
  },
];

export const FRANCHISE_BENEFITS = [
  {
    icon: '📈',
    title: 'Proven ROI',
    desc: 'Our franchise model delivers an average ROI within 24 months, backed by 12 years of operational data.',
  },
  {
    icon: '🏗️',
    title: 'Full Build-Out Support',
    desc: "From site selection to grand opening, our team manages construction, fit-out, and equipment procurement.",
  },
  {
    icon: '📚',
    title: 'Comprehensive Training',
    desc: "All staff receive Triple's proprietary training program covering operations, coaching standards, and brand delivery.",
  },
  {
    icon: '📣',
    title: 'Marketing Engine',
    desc: 'Leverage our national marketing campaigns, brand assets, and digital acquisition playbook.',
  },
  {
    icon: '🤝',
    title: 'Ongoing Support',
    desc: 'Dedicated franchise support managers, monthly check-ins, and access to our operator community.',
  },
  {
    icon: '💰',
    title: 'Financing Options',
    desc: 'Partnerships with leading banks offering franchise-specific financing with competitive rates.',
  },
];

export const TIMELINE = [
  { year: '2012', event: 'Triple Founded', desc: 'First branch opened in Zamalek with 800sqm and a vision to redefine Egyptian fitness.' },
  { year: '2015', event: 'CrossFit Integration', desc: 'Launched the first certified CrossFit box within a mainstream Egyptian gym.' },
  { year: '2017', event: '5,000 Members', desc: 'Hit the milestone of 5,000 active members across 3 branches.' },
  { year: '2019', event: 'VIP Expansion', desc: 'Opened the flagship New Cairo branch — 5,000sqm of premium fitness space.' },
  { year: '2021', event: 'National Recognition', desc: 'Named Egypt\'s Best Premium Gym by Fitness Arabia magazine for 2nd consecutive year.' },
  { year: '2023', event: 'Franchise Program', desc: 'Launched the Triple Franchise Program, opening the brand to investors nationwide.' },
  { year: '2025', event: 'Triple Reborn', desc: 'Full rebrand and digital transformation. New identity, same uncompromising standards.' },
];

export const GALLERY = [
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80',
  'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=80',
  'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80',
  'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80',
  'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&q=80',
  'https://images.unsplash.com/photo-1549476464-37392f717541?w=600&q=80',
];
