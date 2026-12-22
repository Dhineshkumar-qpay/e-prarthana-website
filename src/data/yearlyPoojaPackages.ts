import type { Pooja } from '@/types';

export interface YearlyTempleScheduleItem {
  month: string;
  temple: string;
  deity: string;
  location: string;
  imageSrc: string;
}

export interface YearlyPoojaPackage {
  slug: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  shortDescription: string;
  description: string;
  priceLabel: string;
  mrpLabel: string;
  callout: string;
  scheduleLabel: string;
  templeSchedule: YearlyTempleScheduleItem[];
  includes: string[];
  pooja: Pooja;
}

const packageOneTemples: YearlyTempleScheduleItem[] = [
  {
    month: 'January',
    temple: 'Uchhi Pillayar Temple',
    deity: 'Pillaiyar (Ganesh)',
    location: 'Malaikottai, Trichy',
    imageSrc: '/images/temples/pillaiyarpatti.svg',
  },
  {
    month: 'February',
    temple: 'Dandayudhapani Temple',
    deity: 'Dandayudapani',
    location: 'Palani',
    imageSrc: '/images/temples/kukke.svg',
  },
  {
    month: 'March',
    temple: 'Vaidhyanathar Temple',
    deity: 'Angarahan & Parvathi',
    location: 'Vaitheeswaran Koil',
    imageSrc: '/images/temples/kashi.svg',
  },
  {
    month: 'April',
    temple: 'Ranganatha Swamy Temple',
    deity: 'Ranganathar',
    location: 'Srirangam',
    imageSrc: '/images/temples/tirumala.svg',
  },
  {
    month: 'May',
    temple: 'Meenakshi Amman Temple',
    deity: 'Meenakshi Amman',
    location: 'Madurai',
    imageSrc: '/images/temples/madurai.svg',
  },
  {
    month: 'June',
    temple: 'Ayyappan Temple',
    deity: 'Ayyappan',
    location: 'Mahalingapuram',
    imageSrc: '/images/temples/sabarimala.svg',
  },
  {
    month: 'July',
    temple: 'Anjeneyar Temple',
    deity: 'Anjeneyar',
    location: 'Namakkal',
    imageSrc: '/images/temples/annavaram.svg',
  },
  {
    month: 'August',
    temple: 'Ashta Lakshmi Temple',
    deity: 'Ashtalakshmi',
    location: 'Chennai',
    imageSrc: '/images/temples/pillaiyarpatti.svg',
  },
  {
    month: 'September',
    temple: 'Sanneswara Bhagawan Temple',
    deity: 'Sanneswara Bhagawan',
    location: 'Thirunallar',
    imageSrc: '/images/temples/rameswaram.svg',
  },
  {
    month: 'October',
    temple: 'Saraswati Temple',
    deity: 'Saraswati',
    location: 'Koothanur',
    imageSrc: '/images/temples/kukke.svg',
  },
  {
    month: 'November',
    temple: 'Kalikambal Temple',
    deity: 'Kalikambal',
    location: 'George Town, Chennai',
    imageSrc: '/images/temples/madurai.svg',
  },
  {
    month: 'December',
    temple: 'Ramaswamy Temple',
    deity: 'Ramar',
    location: 'Kumbakonam',
    imageSrc: '/images/temples/annavaram.svg',
  },
];

export const YEARLY_POOJA_PACKAGES: YearlyPoojaPackage[] = [
  {
    slug: 'package-i',
    title: 'Yearly Subscription Pooja Package - I',
    imageSrc: '/images/packages/yearly-subscription.jpg',
    imageAlt: 'Yearly subscription pooja package across 12 temples',
    shortDescription:
      'One temple pooja each month, with prasadam and Archana ticket couriered after every pooja.',
    description:
      'E-Prarthana offers one temple pooja each month at 12 sacred temples. Pooja is performed on the 25th of each month, with prasadam, the Archana ticket, and an order-details covering letter sent by courier.',
    priceLabel: '₹1,800 / yr',
    mrpLabel: '₹1,800',
    callout: 'Perform pooja at 12 temples from January to December 2027',
    scheduleLabel: '12 temples · one temple each month · pooja on the 25th',
    templeSchedule: packageOneTemples,
    includes: [
      'One temple pooja each month',
      'Pooja scheduled for the 25th of each month',
      'Prasadam and Archana ticket from the specified temple',
      'Courier delivery with an order-details covering letter',
    ],
    pooja: {
      id: 'yearly-pooja-package-i',
      title: 'Yearly Subscription Pooja Package - I',
      temple: '12 Sacred Temples — one temple each month',
      deity: 'Ganesha, Murugan, Shiva, Vishnu & Devi',
      category: 'Pooja Packages',
      sacredCategory: 'Pooja Packages',
      tabGroup: 'Temple Poojas',
      price: 1800,
      mrp: 1800,
      discountLabel: '12 monthly poojas',
      duration: '12 Months',
      rating: 5,
      reviewsCount: 0,
      theme: 'maroon',
      includes: [
        'One temple pooja each month',
        'Monthly prasadam and Archana ticket by courier',
        'Family Archana',
      ],
      description:
        'One temple pooja each month at 12 sacred temples, performed on the 25th of each month',
    },
  },
  {
    slug: 'package-ii',
    title: 'Yearly Subscription Pooja Package - II',
    imageSrc: '/images/packages/yearly-subscription.jpg',
    imageAlt: 'Year-round family pooja subscription package',
    shortDescription:
      'Year-round family prayers for Ekadashi, Pradosham, Pournami, and Janma Nakshatram rituals.',
    description:
      'A year-round family pooja package covering monthly Ekadashi, Pradosham, and Pournami Archanas, an annual Janma Nakshatram Homam, and quarterly sacred prasadam courier boxes.',
    priceLabel: '₹9,999 / yr',
    mrpLabel: '₹14,400',
    callout: 'Year-round family prayers',
    scheduleLabel: 'Annual Pooja Inclusions',
    templeSchedule: [],
    includes: [
      'Monthly Ekadashi, Pradosham & Pournami Archanas',
      'Annual Family Janma Nakshatram Special Homam',
      'Quarterly Sacred Temple Prasadam Courier Boxes',
      'Priority Muhurat & Panjangam Consultation',
    ],
    pooja: {
      id: 'yearly-pooja-package-ii',
      title: 'Yearly Subscription Pooja Package - II',
      temple: 'Multi-Temple Pan-India Pooja Coverage',
      deity: 'Ganesha, Shiva, Vishnu, Devi & Navagrahas',
      category: 'Pooja Packages',
      sacredCategory: 'Pooja Packages',
      tabGroup: 'Trending This Week',
      price: 9999,
      mrp: 14400,
      discountLabel: 'Save 31%',
      duration: '12 Months',
      rating: 5,
      reviewsCount: 312,
      theme: 'royal',
      includes: [
        'Monthly Ekadashi, Pradosham & Pournami Archanas',
        'Annual Family Janma Nakshatram Special Homam',
        'Quarterly Sacred Temple Prasadam Courier Boxes',
        'Priority Muhurat & Panjangam Consultation',
      ],
      description:
        'Year-round family prayers covering Ekadashi, Pradosham, Pournami, and Janma Nakshatram rituals with quarterly Prasadam delivery.',
    },
  },
];
