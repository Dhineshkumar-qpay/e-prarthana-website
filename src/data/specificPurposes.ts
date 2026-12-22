export interface SpecificPurposeCategory {
  slug: string;
  title: string;
  description: string;
  poojaIds: string[];
  templeName?: string;
  location?: string;
  templeDescription?: string;
}

export const SPECIFIC_PURPOSE_CATEGORIES: SpecificPurposeCategory[] = [
  {
    slug: 'purpose-relief-doshams',
    title: 'Pooja to get relief from doshams',
    description:
      'Explore traditional temple worship associated with Sarpa Dosha pariharam.',
    poojaIds: ['seshapuriswarar-sarpa-dosha', 'navagraha-shanti-homam'],
    templeName: 'Seshapuriswarar Temple',
    location: 'Thirupampuram, near Kumbakonam',
    templeDescription:
      'Thirupampuram is about 8 km from Peralam, along the Mayiladuthurai–Thiruvarur road, and can also be reached from Kumbakonam via Thirunageswaram and Karaikal. It is counted among the Thevara Sthalams. Tradition holds that Nagarajan, Karkotakan, Adiseshan, Brahma, and Agasthya worshipped Lord Shiva here, revered as Seshapuriswarar. Adisesha is also said to have worshipped Shiva here on Shivaratri night; this observance is remembered during Mahashivaratri.',
  },
  {
    slug: 'purpose-relief-loans-debts',
    title: 'Pooja For Relief from Loans and Debts',
    description:
      'Offer prayers to Swarna Akarshana Bhairavar for relief from debts and financial burdens.',
    poojaIds: ['swarnakarshana-bhairava-pooja'],
    templeName: 'Natarajar Temple',
    location: 'Chidambaram, Tamil Nadu',
  },
  {
    slug: 'purpose-prosperity',
    title: 'Pooja for Prosperity',
    description:
      'Choose Lakshmi and Kubera poojas for prosperity, household grace, and abundance.',
    poojaIds: ['ashtalakshmi-archana', 'vastu-bhoomi-pooja'],
  },
  {
    slug: 'purpose-good-education',
    title: 'To Get Good Education',
    description:
      'Explore Devi poojas for wisdom, learning, confidence, and academic focus.',
    poojaIds: ['meenakshi-lalitha-sahasranamam', 'ashtalakshmi-archana'],
  },
  {
    slug: 'purpose-achieve-trades',
    title: 'To Achieve in All Trades',
    description:
      'Book Ganapathi and Vastu poojas for auspicious beginnings and business growth.',
    poojaIds: ['ganapathi-homam', 'vastu-bhoomi-pooja'],
  },
  {
    slug: 'purpose-health',
    title: 'Pooja For Health',
    description:
      'Find traditional Shiva and Narasimha poojas for health, strength, and wellbeing.',
    poojaIds: ['rudrabhishekam', 'sudarshana-homam'],
    templeName: 'Vaithiswaran Koil Temple, Pushpavana Naathar Temple',
    location: 'Tamil Nadu',
  },
];
