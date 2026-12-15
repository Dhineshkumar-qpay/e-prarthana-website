export interface SubmenuItemCard {
  title: string;
  subtitle: string;
  description: string;
  badge?: string;
  href?: string;
  actionLabel?: string;
}

export interface SubmenuPageContent {
  slug: string;
  section: 'Shopping' | 'Freebies';
  title: string;
  subtitle: string;
  imageSrc?: string;
  imageAlt?: string;
  items: SubmenuItemCard[];
  ctaLabel: string;
  ctaHref: string;
}

export const SHOPPING_PAGES: Record<string, SubmenuPageContent> = {
  'solar-lamps': {
    slug: 'solar-lamps',
    section: 'Shopping',
    title: 'Solar Lamps',
    subtitle:
      'Eco-friendly solar-charged temple deepams and home altar brass-finish LED diyas for continuous auspicious illumination.',
    imageSrc: '/images/solar-lamp.svg',
    imageAlt: 'Traditional Brass-Finish Solar Temple Deepam Lamp',
    items: [
      {
        title: 'Solar Kuthuvilakku Brass-Finish Temple Lamp',
        subtitle: 'Auto Dusk-to-Dawn Glow • 12-Hour Backup',
        description:
          'Weather-resistant traditional standing deepam powered by a compact solar panel for home entrances, tulasi madams, and temple courtyards.',
        badge: '₹1,450',
        href: '/poojas',
        actionLabel: 'Explore Poojas',
      },
      {
        title: 'Solar Kamatchi Amman Tabletop Deepam',
        subtitle: 'Warm Flame LED • Indoor & Balcony',
        description:
          'Safe, smoke-free devotional lamp with realistic flickering jyothi glow and rechargeable solar battery.',
        badge: '₹890',
        href: '/cart',
        actionLabel: 'View Cart',
      },
      {
        title: 'Twin Hanging Solar Temple Lantern Set',
        subtitle: 'Antique Brass Look • IP65 Waterproof',
        description:
          'Pair of carved hanging pooja room lanterns ideal for Navaratri, Karthigai Deepam, and Diwali alankaram.',
        badge: '₹1,950',
        href: '/contact',
        actionLabel: 'Enquire Bulk Order',
      },
    ],
    ctaLabel: 'Contact Desk for Solar Lamp Orders',
    ctaHref: '/contact',
  },
  'how-to-order-poojas': {
    slug: 'how-to-order-poojas',
    section: 'Shopping',
    title: 'How to Order Poojas',
    subtitle:
      'Simple 4-step guide to booking authentic temple Archanas, Homams, and Subscriptions on E-Prarthana.',
    items: [
      {
        title: '1. Select Your Pooja or Temple',
        subtitle: 'Browse Catalog or Temples Directory',
        description:
          'Pick a ritual from Trending Poojas, Special Subscriptions, or select a shrine from our Famous Temples list.',
        badge: 'Step 1',
        href: '/poojas',
        actionLabel: 'Browse Poojas',
      },
      {
        title: '2. Enter Family Sankalpam Details',
        subtitle: 'Devotee Name, Gothram & Nakshatram',
        description:
          'Click Book Sankalpam to specify your family name, Gothram, Janma Nakshatram, and preferred Muhurat date.',
        badge: 'Step 2',
        href: '/panjangam',
        actionLabel: 'Check Panjangam',
      },
      {
        title: '3. Confirm Checkout in Cart',
        subtitle: 'UPI, Cards & NetBanking Supported',
        description:
          'Enter your Prasadam postal delivery address and complete your booking safely through encrypted checkout.',
        badge: 'Step 3',
        href: '/cart',
        actionLabel: 'Open Cart',
      },
      {
        title: '4. Track Ritual & Receive Prasadam',
        subtitle: 'HD Sankalpam Video + Courier Dispatch',
        description:
          'Track your booking milestone under About You -> Order Status and receive sacred Prasadam at your doorstep.',
        badge: 'Step 4',
        href: '/order-status',
        actionLabel: 'Order Status',
      },
    ],
    ctaLabel: 'Start Booking a Pooja',
    ctaHref: '/poojas',
  },
  'site-map-services': {
    slug: 'site-map-services',
    section: 'Shopping',
    title: 'Site Map & Services',
    subtitle:
      'Complete directory of E-Prarthana pooja booking services, temple guides, daily Panjangam tools, freebies, and support pages.',
    items: [
      {
        title: 'Temple Pooja & Homam Services',
        subtitle: 'Archanas, Homams & Subscriptions',
        description:
          'Daily Archana, Ganapathi Homam, Gruhapravesham, Satyanarayana Vratham, Monthly Lakshmi Kubera Pooja, and Yearly Packages.',
        badge: 'Poojas',
        href: '/poojas',
        actionLabel: 'Open Poojas',
      },
      {
        title: 'Famous Temples & Daily Panjangam',
        subtitle: 'Shrines, Tithi & Rahu Kalam',
        description:
          'Explore famous Indian temples with darshan timings alongside interactive daily Panjangam, Muhurat, and festival dates.',
        badge: 'Directory',
        href: '/temples',
        actionLabel: 'Explore Temples',
      },
      {
        title: 'Account, Tracking & Policies',
        subtitle: 'My Account, Cart & Legal Terms',
        description:
          'Manage your devotee profile, check Order Status, review Disclaimer, Privacy Policy, Shipping, and Contact Support.',
        badge: 'Support',
        href: '/contact',
        actionLabel: 'Contact Us',
      },
    ],
    ctaLabel: 'Return to Home Page',
    ctaHref: '/',
  },
};

export const FREEBIES_PAGES: Record<string, SubmenuPageContent> = {
  downloads: {
    slug: 'downloads',
    section: 'Freebies',
    title: 'Downloads',
    subtitle:
      'Free printable devotional slokas, daily Pooja Vidhanam checklists, and sacred calendar PDFs.',
    items: [
      {
        title: 'Daily Nitya Pooja Vidhanam Guide',
        subtitle: 'Step-by-Step Morning Worship',
        description:
          'Includes Sankalpam chant structure, Deeparadhana mantras, and lamp-lighting prayers for everyday home worship.',
        badge: 'Free Guide',
      },
      {
        title: 'Sri Ganesha & Lakshmi Ashtothara Namavali',
        subtitle: '108 Sacred Names Collection',
        description:
          'Formatted cleanly for Friday Kumkumarchana, Sankashti Chaturthi, and family festival recitations.',
        badge: 'Sloka Text',
      },
      {
        title: 'Gruhapravesham Samagri Checklist',
        subtitle: '38-Item Essential Reference',
        description:
          'Complete preparation sheet for housewarming ceremonies, Kalash setup, and Vastu Shanti Homam.',
        badge: 'Checklist',
      },
    ],
    ctaLabel: 'Book a Guided Pooja',
    ctaHref: '/poojas',
  },
  egreeting: {
    slug: 'egreeting',
    section: 'Freebies',
    title: 'eGreeting',
    subtitle:
      'Share auspicious festival, birthday Nakshatram, and anniversary blessings cards with family and friends.',
    items: [
      {
        title: 'Festival & Subha Muhurat Wishes',
        subtitle: 'Diwali, Pongal, Ugadi & Navaratri',
        description:
          'Warm devotional greeting cards featuring sacred lamps, temple gopurams, and traditional Sanskrit blessings.',
        badge: 'Festivals',
      },
      {
        title: 'Janma Nakshatram & Sashtiabdapoorthi Cards',
        subtitle: 'Milestone Family Blessings',
        description:
          'Pair an auspicious eGreeting with a personalized temple Archana booking in your loved one’s Gothram.',
        badge: 'Milestones',
        href: '/poojas',
        actionLabel: 'Gift a Pooja',
      },
      {
        title: 'Gruhapravesham Invitation & Blessing Note',
        subtitle: 'New Home Wishes',
        description:
          'Traditional housewarming blessings celebrating peace, Vastu harmony, and divine grace.',
        badge: 'Home',
      },
    ],
    ctaLabel: 'Explore Gift Poojas',
    ctaHref: '/poojas',
  },
  festivals: {
    slug: 'festivals',
    section: 'Freebies',
    title: 'Festivals',
    subtitle:
      'Explore upcoming Hindu Vrats, Ekadashi, Pradosham, Pournami, and major temple festival dates.',
    items: [
      {
        title: 'Vaikunta Ekadashi & Mokshada Ekadashi',
        subtitle: 'Dec 20, 2026 • Sacred Vishnu Fasting',
        description:
          'Auspicious Ekadashi dedicated to Lord Venkateswara and Vishnu Sahasranamam chanting.',
        badge: 'Ekadashi',
        href: '/panjangam',
        actionLabel: 'View Panjangam',
      },
      {
        title: 'Pradosham & Maha Shivaratri Sevas',
        subtitle: 'Dec 22, 2026 • Sandhya Kalam Shiva Worship',
        description:
          'Perform Bilva Archana and Rudrabhishekam during evening Pradosha Vela for planetary harmony.',
        badge: 'Pradosham',
        href: '/poojas?category=Rudrabhishekam',
        actionLabel: 'Book Rudrabhishekam',
      },
      {
        title: 'Pournami Satyanarayana & Sankashti Chaturthi',
        subtitle: 'Dec 24 & Dec 27, 2026',
        description:
          'Monthly full-moon Satyanarayana Vratham and moonrise Ganesha Sankashti celebrations.',
        badge: 'Monthly Vrat',
        href: '/poojas?category=Satyanarayana+Vratham',
        actionLabel: 'Book Vratham',
      },
    ],
    ctaLabel: 'Open Full Panjangam Calendar',
    ctaHref: '/panjangam',
  },
  'virtual-pooja': {
    slug: 'virtual-pooja',
    section: 'Freebies',
    title: 'Virtual Pooja',
    subtitle:
      'Offer digital flowers, light a sacred virtual deepam, and chant daily Dhyana slokas from anywhere in the world.',
    items: [
      {
        title: 'Light Virtual Ghee Deepam',
        subtitle: 'Morning & Sandhya Deeparadhana',
        description:
          'Begin your day with silent contemplation, Gayatri Mantra, and auspicious lamp meditation.',
        badge: 'Deeparadhana',
      },
      {
        title: 'Offer Virtual Bilva & Lotus Pushpanjali',
        subtitle: 'Shiva, Ganesha, Devi & Balaji',
        description:
          'Recite 108 Ashtothara names with focused devotion when visiting a physical shrine is not possible.',
        badge: 'Archana',
      },
      {
        title: 'Upgrade to Live Temple Sankalpam',
        subtitle: 'Performed by Verified Temple Priests',
        description:
          'Book an actual temple Archana in your Gothram with HD video and sacred Prasadam couriered home.',
        badge: 'Live Seva',
        href: '/poojas',
        actionLabel: 'Book Live Pooja',
      },
    ],
    ctaLabel: 'Book a Live Temple Pooja',
    ctaHref: '/poojas',
  },
  quotes: {
    slug: 'quotes',
    section: 'Freebies',
    title: 'Quotes',
    subtitle:
      'Daily Vedic wisdom, Bhagavad Gita reflections, and timeless spiritual quotes for peace and clarity.',
    items: [
      {
        title: '“Karmanye Vadhikaraste Ma Phaleshu Kadachana”',
        subtitle: 'Bhagavad Gita 2.47',
        description:
          'Perform your sacred duty with full sincerity and devotion, offering the fruits of every action to the Divine.',
        badge: 'Gita Wisdom',
      },
      {
        title: '“Sarve Bhavantu Sukhinah, Sarve Santu Niramayah”',
        subtitle: 'Brihadaranyaka Upanishad Peace Invocation',
        description:
          'May all beings everywhere live in happiness, harmony, good health, and spiritual peace.',
        badge: 'Upanishad',
      },
      {
        title: '“Dharmo Rakshati Rakshitah”',
        subtitle: 'Mahabharata',
        description:
          'Righteousness protects those who uphold truth, compassion, and selfless prayer in daily life.',
        badge: 'Dharma',
      },
    ],
    ctaLabel: 'Explore Daily Panjangam',
    ctaHref: '/panjangam',
  },
};
