export type PoojaTheme = 'maroon' | 'saffron' | 'gold' | 'royal';

export type PoojaTabGroup =
  | 'Trending This Week'
  | 'Homam & Havans'
  | 'Temple Poojas'
  | 'Festival Vrathams';

export type CategoryIconName =
  | 'Sparkles'
  | 'Flame'
  | 'Sun'
  | 'Home'
  | 'BookOpen'
  | 'Compass'
  | 'Droplets'
  | 'Gift';

export interface PoojaCategory {
  id: string;
  name: string;
  count: number;
  icon: CategoryIconName;
  subtitle?: string;
  imageSrc: string;
}

export type SacredPoojaCategory =
  | 'Pooja Packages'
  | 'Specific Pooja'
  | 'Monthly Pooja'
  | 'Daily Pooja'
  | 'Special Pooja';

export interface Pooja {
  id: string;
  title: string;
  temple: string;
  deity: string;
  category: string;
  sacredCategory?: SacredPoojaCategory;
  tabGroup: PoojaTabGroup;
  price: number;
  mrp: number;
  discountLabel: string;
  duration: string;
  rating: number;
  reviewsCount: number;
  theme: PoojaTheme;
  includes: string[];
  description: string;
}

export interface DevoteeReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  pooja: string;
  text: string;
}

export interface Temple {
  id: string;
  name: string;
  imageSrc: string;
  detailImageSrc?: string;
  location: string;
  nearestTown: string;
  district: string;
  state: string;
  deity: string;
  leadTime: string;
  price: number;
  tradition: string;
  timings: string;
  speciality: string;
  highlights: string[];
  poojaIds: string[];
  description: string;
}

export interface PanchangamCity {
  name: string;
  sunriseOffsetMin: number;
  sunsetOffsetMin: number;
}

export interface WeekdayInfo {
  en: string;
  sa: string;
  lord: string;
}

export interface SubhaHoraItem {
  time: string;
  planet: string;
  quality: string;
}

export interface DailyPanjangam {
  formattedDate: string;
  city: string;
  samvatsaram: string;
  masam: string;
  ayana: string;
  paksham: string;
  vaaram: WeekdayInfo;
  tithi: string;
  tithiEnd: string;
  nakshatram: string;
  nakshatramLord: string;
  yogam: string;
  karanam: string;
  sunrise: string;
  sunset: string;
  rahuKalam: string;
  yamagandam: string;
  gulikai: string;
  abhijitMuhurat: string;
  brahmaMuhurat: string;
  amritKalam: string;
  subhaHora: SubhaHoraItem[];
}

export interface UpcomingFestival {
  date: string;
  name: string;
  significance: string;
  recommendedPoojaId: string;
  recommendedPoojaName: string;
}

export interface SankalpamDetails {
  selectedTemple?: string;
  devoteeName?: string;
  gothram?: string;
  nakshatram?: string;
  poojaDate?: string;
}

export interface CartBookingItem {
  entryKey: string;
  id: string;
  title: string;
  temple: string;
  price: number;
  qty: number;
  itemType?: 'pooja' | 'product';
  devoteeName: string;
  gothram: string;
  nakshatram: string;
  poojaDate: string;
}

export interface UserAccount {
  email: string;
  password: string;
  passwordQuestion: string;
  passwordAnswer: string;
  fullName: string;
  address: string;
  city: string;
  zipcode: string;
  state: string;
  country: string;
  phone: string;
  gender: string;
  dateOfBirth: string;
}

export interface OrderMilestone {
  title: string;
  detail: string;
  done: boolean;
}

export interface OrderAddress {
  name: string;
  address: string;
  city: string;
  postalCode: string;
  state: string;
  country: string;
}

export interface OrderSankalpamMember {
  name: string;
  star: string;
  gothram: string;
}

export interface TrackedOrder {
  orderId: string;
  email: string;
  poojaTitle: string;
  temple: string;
  sankalpamName: string;
  poojaDate: string;
  orderedOn: string;
  amount: number;
  shippingCost?: number;
  billingInformation?: OrderAddress;
  shippingInformation?: OrderAddress;
  sankalpamMembers?: OrderSankalpamMember[];
  shipmentDetails?: {
    courier: string;
    waybill: string;
    shippedOn: string;
  };
  statusLabel: string;
  courierNote: string;
  steps: OrderMilestone[];
}
