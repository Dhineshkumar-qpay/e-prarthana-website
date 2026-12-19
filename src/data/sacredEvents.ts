export interface SacredEventTemple {
  id: string;
  name: string;
  city: string;
  area: string;
  price: number;
  description: string;
}

export interface SacredEvent {
  slug: string;
  eventname: string;
  eventimage: string;
  eventdate: string;
  eventdescription: string;
  deity: string;
  about: string;
  notice?: string;
  packageTitle: string;
  packageDescription: string;
  packagePrice: number;
  temples: SacredEventTemple[];
}

export const SACRED_EVENTS: SacredEvent[] = [
  {
    slug: 'vinayaka-chaturthi',
    eventname: 'Vinayaka Chaturthi Special Homam',
    eventimage:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEmyI_Q8IvL_GSCgWyg7p-rw8_8-eRw-QzFXj0ov-9S1vrtl5ZYUUd5vJO&s=10',
    eventdate: 'Dec 13, 2026',
    eventdescription:
      'Invoke Lord Karpaga Vinayagar’s blessings with Sankashti Ganapathi Homam and family Gothram Sankalpam.',
    deity: 'Lord Ganesha',
    about:
      'Mark the auspicious Chaturthi with prayers to Lord Vinayaka. The homam and archana are offered with your family Sankalpam for wisdom, new beginnings, and the removal of obstacles.',
    packageTitle: 'Sri Maha Ganapathi Homam',
    packageDescription: 'Personalized Ganapathi Homam and family Sankalpam.',
    packagePrice: 2100,
    temples: [
      {
        id: 'pillaiyarpatti-vinayagar',
        name: 'Karpaga Vinayagar Rock-Cut Temple',
        city: 'Karaikudi',
        area: 'Pillaiyarpatti',
        price: 2100,
        description: 'Ganapathi Homam, Archana, and sacred prasadam.',
      },
    ],
  },
  {
    slug: 'vaikunta-ekadashi',
    eventname: 'Vaikunta Ekadashi Mukkoti Utsavam',
    eventimage:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCWgwUySkLt3i55-WNd7WoAhzBd-FYuHYiwy1C17dPLH7BfPa8oY3WWpST&s=10',
    eventdate: 'Dec 20, 2026',
    eventdescription:
      'Auspicious Vaikunta Dwara Darshan day dedicated to Sri Srinivasa Kalyana Utsavam and Tulasi Archana.',
    deity: 'Lord Vishnu',
    about:
      'Vaikunta Ekadashi is a sacred day devoted to Lord Vishnu. Devotees observe fasting and prayer, recite Vishnu Sahasranamam, and seek blessings through temple Archana and Tulasi offerings.',
    notice:
      'Choose the complete three-temple package or book an individual temple seva. Prasadam dispatch details are provided with your booking.',
    packageTitle: 'Balaji Pooja Package',
    packageDescription:
      'A three-temple Vishnu Archana package featuring sacred Perumal shrines.',
    packagePrice: 750,
    temples: [
      {
        id: 'ranganatha-swamy-srirangam',
        name: 'Ranganatha Swamy Temple',
        city: 'Srirangam (Trichy)',
        area: 'Srirangam',
        price: 300,
        description: 'Sri Ranganatha Swamy Archana and family Sankalpam.',
      },
      {
        id: 'veetrirundha-perumal',
        name: 'Veetrirundha Perumal Temple',
        city: 'Thirumazhisai',
        area: 'Thirumazhisai',
        price: 300,
        description: 'Perumal Archana with your family’s prayer intentions.',
      },
      {
        id: 'gajendra-varadaraja-perumal',
        name: 'Gajendra Varadaraja Perumal Temple',
        city: 'Kumbakonam',
        area: 'Kumbakonam',
        price: 300,
        description: 'Varadaraja Perumal Archana and sacred prasadam.',
      },
    ],
  },
  {
    slug: 'margashirsha-pournami',
    eventname: 'Margashirsha Pournami Lakshmi Kubera Pooja',
    eventimage: '/images/packages/lakshmi-kubera-pooja.jpg',
    eventdate: 'Dec 24, 2026',
    eventdescription:
      'Full-moon Mahalakshmi & Kubera prosperity archana with Kanakadhara chanting and Prasadam dispatch.',
    deity: 'Goddess Mahalakshmi',
    about:
      'Observe the full moon with Sri Suktam and Lakshmi Kubera prayers. This special Archana is offered with family Sankalpam for harmony, well-being, and prosperity.',
    packageTitle: 'Lakshmi Kubera Archana',
    packageDescription: 'Full-moon Archana and family Sankalpam.',
    packagePrice: 450,
    temples: [
      {
        id: 'mahalakshmi-kubera-archana',
        name: 'Sri Mahalakshmi Temple',
        city: 'Chennai',
        area: 'Temple Street',
        price: 450,
        description: 'Sri Suktam Archana and Lakshmi Kubera prayers.',
      },
    ],
  },
  {
    slug: 'mandala-pooja-makara-jyothi',
    eventname: 'Mandala Pooja & Makara Jyothi Seva',
    eventimage:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyQVJfAPSfoeQGm3ChP1RYGEutp7P0Y5q3tMbl9pKDwgJPRuZZ3BHgRyQ&s=10',
    eventdate: 'Dec 27, 2026',
    eventdescription:
      'Sacred Sabarimala tradition Neyyabhishekam, Deeparadhana, and Harivarasanam blessings for devotees.',
    deity: 'Lord Ayyappa',
    about:
      'The Mandala season is dedicated to Lord Ayyappa and the observance of the traditional vratam. Participate in Neyyabhishekam, Deeparadhana, and prayers with your family Sankalpam.',
    packageTitle: 'Sri Dharma Sastha Mandala Seva',
    packageDescription: 'Ayyappa Archana and Mandala-season seva.',
    packagePrice: 1100,
    temples: [
      {
        id: 'sabarimala-dharma-sastha',
        name: 'Sabarimala Sri Dharma Sastha Temple',
        city: 'Pamba / Erumely, Kerala',
        area: 'Sannidhanam, Periyar Reserve',
        price: 1100,
        description: 'Neyyabhishekam, Archana, and Mandala Pooja.',
      },
    ],
  },
];
