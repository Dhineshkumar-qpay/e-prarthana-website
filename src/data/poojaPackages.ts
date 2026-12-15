export interface PoojaPackageTempleDetail {
  id: string;
  listLabel: string;
  templeName: string;
  significance: string;
  deity: string;
  location: string;
  imageSrc: string;
}

export type PackageBarTheme = 'maroon' | 'green' | 'royal';

export interface PoojaPackageItem {
  id: string;
  title: string;
  templeCount: number;
  price: number;
  callout: string;
  imageSrc: string;
  imageAlt: string;
  barTheme: PackageBarTheme;
  temples: PoojaPackageTempleDetail[];
}

export const POOJA_PACKAGES: PoojaPackageItem[] = [
  {
    id: 'pancha-boodha-stala',
    title: 'Pancha Boodha Stala Pooja Package',
    templeCount: 5,
    price: 925,
    callout: 'Perform pooja at Pancha Boodha Stalams',
    imageSrc: '/images/packages/yearly-subscription.jpg',
    imageAlt: 'Lord Shiva and Goddess Parvati sacred Pancha Boodha Stala pooja',
    barTheme: 'maroon',
    temples: [
      {
        id: 'kalahasti-nathar',
        listLabel: 'Air - Kalahasti Nathar Temple',
        templeName: 'Kalahasti Nathar Temple',
        significance: 'Air / Vaayu (Wind)',
        deity: 'Kalahastinathar',
        location: 'Sri Kalahasti',
        imageSrc: '/images/temples/srisailam.svg',
      },
      {
        id: 'ekambranathar',
        listLabel: 'Earth - Ekambranathar Temple',
        templeName: 'Ekambranathar Temple',
        significance: 'Earth',
        deity: 'Ekambaranathar',
        location: 'Kancheepuram',
        imageSrc: '/images/temples/madurai.svg',
      },
      {
        id: 'arunachaleshwar',
        listLabel: 'Fire - Arunachaleshwar Temple',
        templeName: 'Arunachaleshwar Temple',
        significance: 'Fire / Agni',
        deity: 'Arunachaleswarar',
        location: 'Thiruvannamalai',
        imageSrc: '/images/temples/kashi.svg',
      },
      {
        id: 'natarajar',
        listLabel: 'Sky - Natarajar Temple',
        templeName: 'Natarajar Temple',
        significance: 'Sky / Akasha (Space)',
        deity: 'Thillai Natarajar',
        location: 'Chidambaram',
        imageSrc: '/images/temples/rameswaram.svg',
      },
      {
        id: 'jambukesvaram',
        listLabel: 'Water - Jambukesvaram Temple',
        templeName: 'Jambukesvaram Temple',
        significance: 'Water / Appu',
        deity: 'Jambukeswarar & Akilandeswari',
        location: 'Thiruvanaikaval, Trichy',
        imageSrc: '/images/temples/sabarimala.svg',
      },
    ],
  },
  {
    id: 'aaru-padai-veedu',
    title: 'Aaru Padai Veedu Pooja Package',
    templeCount: 6,
    price: 1350,
    callout: 'Perform pooja at Six Murugan Temples',
    imageSrc: '/images/temples/kukke.svg',
    imageAlt: 'Lord Murugan Six Sacred Abodes Aaru Padai Veedu pooja',
    barTheme: 'green',
    temples: [
      {
        id: 'tiruchendur',
        listLabel: 'Balasubramanya Swamy Temple, Tiruchendur',
        templeName: 'Balasubramanya Swamy Temple',
        significance: 'Second Padai Veedu (Seashore Shrine)',
        deity: 'Sri Senthil Andavar (Murugan)',
        location: 'Tiruchendur',
        imageSrc: '/images/temples/rameswaram.svg',
      },
      {
        id: 'palani',
        listLabel: 'Dandayudapani Temple, Palani',
        templeName: 'Dandayudapani Temple',
        significance: 'Third Padai Veedu (Hilltop Shrine)',
        deity: 'Sri Dhandayuthapani Swamy',
        location: 'Palani',
        imageSrc: '/images/temples/kukke.svg',
      },
      {
        id: 'tiruttani',
        listLabel: 'Subramanya Swamy Temple, Tiruttani',
        templeName: 'Subramanya Swamy Temple',
        significance: 'Fifth Padai Veedu (Shanthi Sthalam)',
        deity: 'Sri Subramanya Swamy',
        location: 'Tiruttani',
        imageSrc: '/images/temples/tirumala.svg',
      },
      {
        id: 'thiruparankundram',
        listLabel: 'Subramanya Swamy Temple, Thiruparankundram',
        templeName: 'Subramanya Swamy Temple',
        significance: 'First Padai Veedu (Celestial Wedding)',
        deity: 'Sri Subramanya Swamy & Deivanai',
        location: 'Thiruparankundram, Madurai',
        imageSrc: '/images/temples/madurai.svg',
      },
      {
        id: 'palamudircholai',
        listLabel: 'Subramanya Swamy Temple, Palamudircholai',
        templeName: 'Subramanya Swamy Temple',
        significance: 'Sixth Padai Veedu (Vana Sthalam)',
        deity: 'Sri Solaimalai Murugan',
        location: 'Palamudircholai, Madurai',
        imageSrc: '/images/temples/sabarimala.svg',
      },
      {
        id: 'swamimalai',
        listLabel: 'Swamynathaswamy Temple, Swamimalai',
        templeName: 'Swamynathaswamy Temple',
        significance: 'Fourth Padai Veedu (Pranava Upadesam)',
        deity: 'Sri Swaminatha Swamy',
        location: 'Swamimalai, Kumbakonam',
        imageSrc: '/images/temples/pillaiyarpatti.svg',
      },
    ],
  },
  {
    id: 'navagraha-stala',
    title: 'Navagraha Stala Pooja Package',
    templeCount: 9,
    price: 1650,
    callout: 'Perform pooja at Nine Navagraha Temples',
    imageSrc: '/images/packages/religious-tour.jpg',
    imageAlt: 'Sacred Navagraha Stala Pooja Package temples',
    barTheme: 'royal',
    temples: [
      {
        id: 'suryanar-koil',
        listLabel: 'Sun - Suryanar Koil Temple',
        templeName: 'Suryanar Koil Temple',
        significance: 'Surya (Sun) — Vitality & Leadership',
        deity: 'Sri Suryanarayana Swamy',
        location: 'Suryanar Koil, Thanjavur',
        imageSrc: '/images/temples/annavaram.svg',
      },
      {
        id: 'thingalur',
        listLabel: 'Moon - Kailasanathar Temple, Thingalur',
        templeName: 'Kailasanathar Temple',
        significance: 'Chandra (Moon) — Peace & Clarity',
        deity: 'Sri Kailasanathar & Periyanayaki',
        location: 'Thingalur, Thanjavur',
        imageSrc: '/images/temples/kashi.svg',
      },
      {
        id: 'vaitheeswaran-koil',
        listLabel: 'Mars - Vaitheeswaran Koil',
        templeName: 'Vaitheeswaran Koil',
        significance: 'Angaraka (Mars) — Health & Courage',
        deity: 'Sri Vaidyanatha Swamy & Thaiyalnayaki',
        location: 'Vaitheeswaran Koil, Mayiladuthurai',
        imageSrc: '/images/temples/kukke.svg',
      },
      {
        id: 'thiruvenkadu',
        listLabel: 'Mercury - Swetharanyeswarar Temple',
        templeName: 'Swetharanyeswarar Temple',
        significance: 'Budha (Mercury) — Wisdom & Learning',
        deity: 'Sri Swetharanyeswarar & Brahma Vidyambigai',
        location: 'Thiruvenkadu, Sirkazhi',
        imageSrc: '/images/temples/madurai.svg',
      },
      {
        id: 'alangudi',
        listLabel: 'Jupiter - Apatsahayesvarar Temple, Alangudi',
        templeName: 'Apatsahayesvarar Temple',
        significance: 'Guru (Jupiter) — Grace & Prosperity',
        deity: 'Sri Dakshinamurthy & Apatsahayesvarar',
        location: 'Alangudi, Tiruvarur',
        imageSrc: '/images/temples/pillaiyarpatti.svg',
      },
      {
        id: 'kanjanoor',
        listLabel: 'Venus - Agneeswarar Temple, Kanjanoor',
        templeName: 'Agneeswarar Temple',
        significance: 'Sukra (Venus) — Harmony & Abundance',
        deity: 'Sri Agneeswarar & Karpagambal',
        location: 'Kanjanoor, Thanjavur',
        imageSrc: '/images/temples/srisailam.svg',
      },
      {
        id: 'thirunallar',
        listLabel: 'Saturn - Darbharanyeswarar Temple, Thirunallar',
        templeName: 'Darbharanyeswarar Temple',
        significance: 'Shani (Saturn) — Sade Sati Relief',
        deity: 'Sri Saneeswarar & Darbharanyeswarar',
        location: 'Thirunallar, Karaikal',
        imageSrc: '/images/temples/rameswaram.svg',
      },
      {
        id: 'thirunageswaram',
        listLabel: 'Rahu - Naganathaswamy Temple, Thirunageswaram',
        templeName: 'Naganathaswamy Temple',
        significance: 'Rahu — Obstacle Removal & Fortune',
        deity: 'Sri Naganathaswamy & Rahu Bhagavan',
        location: 'Thirunageswaram, Kumbakonam',
        imageSrc: '/images/temples/sabarimala.svg',
      },
      {
        id: 'keezhaperumpallam',
        listLabel: 'Ketu - Naganathaswamy Temple, Keezhaperumpallam',
        templeName: 'Naganathaswamy Temple',
        significance: 'Ketu — Spiritual Growth & Intuition',
        deity: 'Sri Naganathaswamy & Ketu Bhagavan',
        location: 'Keezhaperumpallam, Poompuhar',
        imageSrc: '/images/temples/tirumala.svg',
      },
    ],
  },
];
