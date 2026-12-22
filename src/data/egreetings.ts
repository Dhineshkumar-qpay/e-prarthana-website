import { AMMAN_GALLERY_PHOTOS, type DeityGalleryPhoto } from '@/data/ammanGallery';

export interface EGreetingCategory {
  id: string;
  name: string;
  subtitle: string;
  photos: DeityGalleryPhoto[];
}

export const EGREETING_CATEGORIES: EGreetingCategory[] = [
  {
    id: 'amman',
    name: 'Amman',
    subtitle: 'Sri Meenakshi, Abirami, Kamakshi & Shakti Devi',
    photos: AMMAN_GALLERY_PHOTOS,
  },
  {
    id: 'ayyappa',
    name: 'Ayyappa',
    subtitle: 'Sabarimala Sri Dharma Sastha',
    photos: [
      { id: 'ayyappa-1', title: 'Sabarimala Sannidhanam', caption: 'Pathinettam Padi and the sacred Sannidhanam.', src: '/images/temples/sabarimala.svg' },
      { id: 'ayyappa-2', title: 'Mandala Neyyabhishekam', caption: 'A devotional greeting inspired by the Mandala season.', src: '/images/packages/yearly-subscription.jpg' },
      { id: 'ayyappa-3', title: 'Kulathupuzha Bala Sastha', caption: 'Sri Dharma Sastha at the ancient Kulathupuzha shrine.', src: '/images/temples/sabarimala.svg' },
      { id: 'ayyappa-4', title: 'Aryankavu Dharma Sastha', caption: 'A sacred Sastha shrine in the Western Ghats.', src: '/images/temples/srisailam.svg' },
      { id: 'ayyappa-5', title: 'Achankovil Sastha Shrine', caption: 'Traditional worship at the Achankovil Sastha shrine.', src: '/images/temples/sabarimala.svg' },
      { id: 'ayyappa-6', title: 'Erumely Petta Thullal Shrine', caption: 'A greeting for the traditional Sabarimala pilgrimage.', src: '/images/packages/religious-tour.jpg' },
    ],
  },
  {
    id: 'balaji',
    name: 'Balaji',
    subtitle: 'Sri Venkateswara & Divya Desam greetings',
    photos: [
      { id: 'balaji-1', title: 'Sri Venkateswara - Tirumala', caption: 'Ananda Nilayam on the sacred Seven Hills.', src: '/images/temples/tirumala.svg' },
      { id: 'balaji-2', title: 'Srinivasa Kalyana Utsavam', caption: 'A divine wedding celebration of Srinivasa and Padmavathi.', src: '/images/packages/religious-tour.jpg' },
      { id: 'balaji-3', title: 'Satyanarayana Swamy - Annavaram', caption: 'A devotional greeting from Ratnagiri Hill.', src: '/images/temples/annavaram.svg' },
      { id: 'balaji-4', title: 'Ranganathaswamy - Srirangam', caption: 'Darshan of Periya Perumal at Bhooloka Vaikuntam.', src: '/images/temples/tirumala.svg' },
      { id: 'balaji-5', title: 'Oppiliappan Koil - Kumbakonam', caption: 'Sri Uppiliappan and Bhoomi Devi blessings.', src: '/images/temples/annavaram.svg' },
      { id: 'balaji-6', title: 'Alagar Kovil - Kallazhagar', caption: 'A festive greeting from the Chithirai celebrations.', src: '/images/temples/madurai.svg' },
    ],
  },
  {
    id: 'ganesh',
    name: 'Ganesh',
    subtitle: 'Sri Maha Ganapathi & Karpaga Vinayagar',
    photos: [
      { id: 'ganesh-1', title: 'Maha Ganapathi - Blessing Form', caption: 'Sri Maha Ganapathi blessing new beginnings.', src: '/images/ganesha-blessing.jpg' },
      { id: 'ganesh-2', title: 'Karpaga Vinayagar - Pillaiyarpatti', caption: 'The ancient rock-cut Vinayagar shrine.', src: '/images/temples/pillaiyarpatti.svg' },
      { id: 'ganesh-3', title: 'Ucchi Pillayar - Tiruchirappalli', caption: 'Rockfort hilltop Vinayagar darshan.', src: '/images/ganesha-blessing.jpg' },
      { id: 'ganesh-4', title: 'Siddhivinayak - Mumbai', caption: 'A Ganesh Chaturthi blessing from Mumbai.', src: '/images/temples/pillaiyarpatti.svg' },
      { id: 'ganesh-5', title: 'Kanipakam Varasiddhi Vinayaka', caption: 'Swayambhu Sri Varasiddhi Vinayaka blessings.', src: '/images/ganesha-blessing.jpg' },
      { id: 'ganesh-6', title: 'Manakula Vinayagar - Puducherry', caption: 'A festive greeting with modaka and floral offerings.', src: '/images/packages/yearly-subscription.jpg' },
      { id: 'ganesh-7', title: 'Swetha Vinayagar - Thiruvalanchuzhi', caption: 'Traditional worship of the sacred white Vinayagar.', src: '/images/ganesha-blessing.jpg' },
      { id: 'ganesh-8', title: 'Ashtavinayak - Morgaon', caption: 'Mayureshwar Ganapathi blessings.', src: '/images/temples/pillaiyarpatti.svg' },
      { id: 'ganesh-9', title: 'Vighnaharta Ganapathi Homam', caption: 'A greeting for auspicious beginnings and blessings.', src: '/images/ganesha-blessing.jpg' },
    ],
  },
  {
    id: 'krishna',
    name: 'Krishna',
    subtitle: 'Sri Venugopala Krishna, Guruvayurappan & Udupi',
    photos: [
      { id: 'krishna-1', title: 'Venugopala Krishna - Flute Darshan', caption: 'Lord Krishna playing the bamboo flute.', src: '/images/gallery/krishna.jpg' },
      { id: 'krishna-2', title: 'Guruvayurappan - Guruvayur', caption: 'Sacred Nirmalya Darshan of Sri Guruvayurappan.', src: '/images/gallery/krishna.jpg' },
      { id: 'krishna-3', title: 'Rajagopalaswamy - Mannargudi', caption: 'Golden alankaram at Dakshina Dwaraka.', src: '/images/packages/religious-tour.jpg' },
      { id: 'krishna-4', title: 'Udupi Sri Krishna Matha', caption: 'Kanakana Kindi darshan of Bala Krishna.', src: '/images/temples/tirumala.svg' },
      { id: 'krishna-5', title: 'Parthasarathy Swamy - Triplicane', caption: 'Sri Venkatakrishnan darshan at Triplicane.', src: '/images/gallery/krishna.jpg' },
      { id: 'krishna-6', title: 'Bala Krishna - Navaneetha Pooja', caption: 'Gokulashtami butter and tulasi alankaram.', src: '/images/packages/religious-tour.jpg' },
      { id: 'krishna-7', title: 'Dwarkadhish - Dwarka Shrine', caption: 'Evening Mangala Aarti darshan.', src: '/images/temples/annavaram.svg' },
      { id: 'krishna-8', title: 'Banke Bihari - Vrindavan', caption: 'Festive phool bangla floral darshan.', src: '/images/gallery/krishna.jpg' },
      { id: 'krishna-9', title: 'Panduranga Vittala - Pandharpur', caption: 'Ashadhi Ekadashi Vithoba Rukmini darshan.', src: '/images/temples/tirumala.svg' },
      { id: 'krishna-10', title: 'Santhana Gopala Krishna', caption: 'Auspicious family blessings and prayers.', src: '/images/gallery/krishna.jpg' },
    ],
  },
  {
    id: 'lakshmi',
    name: 'Lakshmi',
    subtitle: 'Sri Mahalakshmi, Ashtalakshmi & Kubera Shrine',
    photos: [
      { id: 'lakshmi-1', title: 'Ashtalakshmi - Besant Nagar', caption: 'The eight forms of Goddess Lakshmi.', src: '/images/packages/lakshmi-kubera-pooja.jpg' },
      { id: 'lakshmi-2', title: 'Sri Lakshmi Kubera Kalash', caption: 'A Pournami prosperity altar greeting.', src: '/images/packages/lakshmi-kubera-pooja.jpg' },
      { id: 'lakshmi-3', title: 'Padmavathi Ammavaru - Tiruchanur', caption: 'Sri Padmavathi Devi Friday pooja.', src: '/images/gallery/amman.jpg' },
      { id: 'lakshmi-4', title: 'Kanakadhara Mahalakshmi', caption: 'Blessings of Sri Mahalakshmi.', src: '/images/packages/lakshmi-kubera-pooja.jpg' },
      { id: 'lakshmi-5', title: 'Kolhapur Sri Mahalakshmi', caption: 'Karveer Nivasini Ambabai shrine.', src: '/images/temples/annavaram.svg' },
      { id: 'lakshmi-6', title: 'Ranganayaki Thaiyar - Srirangam', caption: 'Sri Ranganayaki Devi darshan.', src: '/images/gallery/amman.jpg' },
      { id: 'lakshmi-7', title: 'Deepavali Kedara Gauri & Lakshmi', caption: 'Festive lamps, lotus petals, and kumkum.', src: '/images/packages/lakshmi-kubera-pooja.jpg' },
      { id: 'lakshmi-8', title: 'Golden Yantra & Coin Blessings', caption: 'Kubera Coin and Sri Suktam Kumkumarchana.', src: '/images/packages/yearly-subscription.jpg' },
      { id: 'lakshmi-9', title: 'Gajalakshmi Sacred Alankaram', caption: 'Traditional Friday evening prosperity darshan.', src: '/images/packages/lakshmi-kubera-pooja.jpg' },
    ],
  },
  {
    id: 'murugan',
    name: 'Murugan',
    subtitle: 'Aaru Padai Veedu & Kukke Subramanya',
    photos: [
      { id: 'murugan-1', title: 'Dhandayuthapani - Palani Hills', caption: 'Panchamritam Abhishekam at Palani Murugan.', src: '/images/temples/kukke.svg' },
      { id: 'murugan-2', title: 'Senthil Andavar - Tiruchendur', caption: 'Seashore Padai Veedu shrine.', src: '/images/temples/rameswaram.svg' },
      { id: 'murugan-3', title: 'Swaminathaswamy - Swamimalai', caption: 'Pranava Mantra Upadesam at the fourth Padai Veedu.', src: '/images/temples/pillaiyarpatti.svg' },
      { id: 'murugan-4', title: 'Subramanya Swamy - Tiruttani', caption: 'Shanthi Sthalam darshan at the fifth Padai Veedu.', src: '/images/temples/tirumala.svg' },
      { id: 'murugan-5', title: 'Thiruparankundram Murugan', caption: 'The first Padai Veedu near Madurai.', src: '/images/temples/madurai.svg' },
      { id: 'murugan-6', title: 'Kukke Sri Subramanya', caption: 'Ashlesha Bali and Shashti Vel Archana shrine.', src: '/images/temples/kukke.svg' },
    ],
  },
  {
    id: 'shiva',
    name: 'Shiva',
    subtitle: 'Kashi Vishwanath, Rameswaram & Pancha Boodha',
    photos: [
      { id: 'shiva-1', title: 'Kashi Vishwanath Jyotirlinga', caption: 'Sacred shrine on the banks of River Ganga.', src: '/images/temples/kashi.svg' },
      { id: 'shiva-2', title: 'Ramanathaswamy - Rameswaram', caption: 'Island Jyotirlinga and sacred corridors.', src: '/images/temples/rameswaram.svg' },
      { id: 'shiva-3', title: 'Arunachaleswarar - Thiruvannamalai', caption: 'Pancha Boodha Agni Sthalam.', src: '/images/temples/kashi.svg' },
      { id: 'shiva-4', title: 'Thillai Natarajar - Chidambaram', caption: 'Chit Sabha cosmic dance sanctum.', src: '/images/temples/rameswaram.svg' },
      { id: 'shiva-5', title: 'Kalahastinathar - Sri Kalahasti', caption: 'Vaayu Lingam Rahu-Ketu Pariharam shrine.', src: '/images/temples/srisailam.svg' },
      { id: 'shiva-6', title: 'Mallikarjuna Swamy - Srisailam', caption: 'Jyotirlinga in the Nallamala Hills.', src: '/images/temples/srisailam.svg' },
      { id: 'shiva-7', title: 'Brihadeeswarar - Thanjavur', caption: 'Chola architectural marvel and Big Temple Lingam.', src: '/images/temples/kashi.svg' },
      { id: 'shiva-8', title: 'Kapaleeshwarar - Mylapore', caption: 'Arubathu Moovar and Pradosham pooja.', src: '/images/temples/rameswaram.svg' },
      { id: 'shiva-9', title: 'Ekambaranathar - Kanchipuram', caption: 'Prithvi Lingam temple and mango tree shrine.', src: '/images/temples/madurai.svg' },
    ],
  },
];
