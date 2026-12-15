import type {
  DailyPanjangam,
  PanchangamCity,
  UpcomingFestival,
  WeekdayInfo,
} from '@/types';

export const PANCHANGAM_CITIES: PanchangamCity[] = [
  { name: 'Chennai, TN', sunriseOffsetMin: 0, sunsetOffsetMin: 0 },
  { name: 'Hyderabad, TS', sunriseOffsetMin: 11, sunsetOffsetMin: 9 },
  { name: 'Tirupati, AP', sunriseOffsetMin: 4, sunsetOffsetMin: 3 },
  { name: 'Bengaluru, KA', sunriseOffsetMin: 12, sunsetOffsetMin: 14 },
  { name: 'Madurai, TN', sunriseOffsetMin: 7, sunsetOffsetMin: 11 },
  { name: 'Varanasi, UP', sunriseOffsetMin: 2, sunsetOffsetMin: -12 },
  { name: 'Mumbai, MH', sunriseOffsetMin: 34, sunsetOffsetMin: 28 },
  { name: 'New Delhi, DL', sunriseOffsetMin: 22, sunsetOffsetMin: -4 },
];

const WEEKDAYS: WeekdayInfo[] = [
  { en: 'Sunday', sa: 'Bhanuvasara (Ravivara)', lord: 'Surya (Sun)' },
  { en: 'Monday', sa: 'Induvasara (Somavara)', lord: 'Chandra (Moon)' },
  { en: 'Tuesday', sa: 'Bhaumavasara (Mangalavara)', lord: 'Mangala (Mars)' },
  { en: 'Wednesday', sa: 'Saumyavasara (Budhavara)', lord: 'Budha (Mercury)' },
  { en: 'Thursday', sa: 'Guruvasara (Brihaspativara)', lord: 'Guru (Jupiter)' },
  { en: 'Friday', sa: 'Bhriguvasara (Shukravara)', lord: 'Shukra (Venus)' },
  { en: 'Saturday', sa: 'Sthiravasara (Shanivara)', lord: 'Shani (Saturn)' },
];

const TITHIS: string[] = [
  'Prathama', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
  'Shashti', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
  'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Pournami',
  'Prathama', 'Dwitiya', 'Tritiya', 'Chaturthi', 'Panchami',
  'Shashti', 'Saptami', 'Ashtami', 'Navami', 'Dashami',
  'Ekadashi', 'Dwadashi', 'Trayodashi', 'Chaturdashi', 'Amavasya',
];

const NAKSHATRAMS: Array<{ name: string; lord: string }> = [
  { name: 'Ashwini', lord: 'Ketu' },
  { name: 'Bharani', lord: 'Shukra' },
  { name: 'Krittika', lord: 'Surya' },
  { name: 'Rohini', lord: 'Chandra' },
  { name: 'Mrigashirsha', lord: 'Mangala' },
  { name: 'Ardra', lord: 'Rahu' },
  { name: 'Punarvasu', lord: 'Guru' },
  { name: 'Pushya', lord: 'Shani' },
  { name: 'Ashlesha', lord: 'Budha' },
  { name: 'Magha', lord: 'Ketu' },
  { name: 'Purva Phalguni', lord: 'Shukra' },
  { name: 'Uttara Phalguni', lord: 'Surya' },
  { name: 'Hasta', lord: 'Chandra' },
  { name: 'Chitra', lord: 'Mangala' },
  { name: 'Swati', lord: 'Rahu' },
  { name: 'Vishakha', lord: 'Guru' },
  { name: 'Anuradha', lord: 'Shani' },
  { name: 'Jyeshtha', lord: 'Budha' },
  { name: 'Mula', lord: 'Ketu' },
  { name: 'Purva Ashadha', lord: 'Shukra' },
  { name: 'Uttara Ashadha', lord: 'Surya' },
  { name: 'Shravana', lord: 'Chandra' },
  { name: 'Dhanishta', lord: 'Mangala' },
  { name: 'Shatabhisha', lord: 'Rahu' },
  { name: 'Purva Bhadrapada', lord: 'Guru' },
  { name: 'Uttara Bhadrapada', lord: 'Shani' },
  { name: 'Revati', lord: 'Budha' },
];

const YOGAMS: string[] = [
  'Vishkambha', 'Priti', 'Ayushman', 'Saubhagya', 'Shobhana',
  'Atiganda', 'Sukarma', 'Dhriti', 'Shoola', 'Ganda',
  'Vriddhi', 'Dhruva', 'Vyaghata', 'Harshana', 'Vajra',
  'Siddhi', 'Vyatipata', 'Variyana', 'Parigha', 'Shiva',
  'Siddha', 'Sadhya', 'Shubha', 'Shukla', 'Brahma', 'Indra', 'Vaidhriti',
];

const KARANAMS: string[] = [
  'Bava', 'Balava', 'Kaulava', 'Taitila', 'Garija', 'Vanija', 'Vishti (Bhadra)',
  'Shakuni', 'Chatushpada', 'Naga', 'Kimstughna',
];

const RAHU_KALAM_BY_DAY: string[] = [
  '04:30 PM – 06:00 PM',
  '07:30 AM – 09:00 AM',
  '03:00 PM – 04:30 PM',
  '12:00 PM – 01:30 PM',
  '01:30 PM – 03:00 PM',
  '10:30 AM – 12:00 PM',
  '09:00 AM – 10:30 AM',
];

const YAMAGANDAM_BY_DAY: string[] = [
  '12:00 PM – 01:30 PM',
  '10:30 AM – 12:00 PM',
  '09:00 AM – 10:30 AM',
  '07:30 AM – 09:00 AM',
  '06:00 AM – 07:30 AM',
  '03:00 PM – 04:30 PM',
  '01:30 PM – 03:00 PM',
];

const GULIKAI_BY_DAY: string[] = [
  '03:00 PM – 04:30 PM',
  '01:30 PM – 03:00 PM',
  '12:00 PM – 01:30 PM',
  '10:30 AM – 12:00 PM',
  '09:00 AM – 10:30 AM',
  '07:30 AM – 09:00 AM',
  '06:00 AM – 07:30 AM',
];

function formatMinutesToTime(totalMinutes: number): string {
  const hrs24 = Math.floor(totalMinutes / 60) % 24;
  const mins = totalMinutes % 60;
  const period = hrs24 >= 12 ? 'PM' : 'AM';
  const hrs12 = hrs24 % 12 === 0 ? 12 : hrs24 % 12;
  return `${String(hrs12).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${period}`;
}

export function getDailyPanjangam(
  dateStr?: string,
  cityName = 'Chennai, TN'
): DailyPanjangam {
  const parsed = dateStr ? new Date(`${dateStr}T06:00:00`) : new Date();
  const safeDate = Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  const dayIdx = safeDate.getDay();

  const epoch = new Date('2026-12-09T00:00:00Z');
  const currentUtc = Date.UTC(safeDate.getFullYear(), safeDate.getMonth(), safeDate.getDate());
  const daysSinceEpoch = Math.floor((currentUtc - epoch.getTime()) / 86400000);

  const lunarAge = ((daysSinceEpoch % 30) + 30) % 30;
  const tithiIndex = Math.floor((lunarAge * 29.53) / 29.53) % 30;
  const paksham = tithiIndex < 15 ? 'Shukla Paksham' : 'Krishna Paksham';
  const tithiName = `${paksham.split(' ')[0]} ${TITHIS[tithiIndex]}`;

  const nakIndex = (((daysSinceEpoch + 18) % 27) + 27) % 27;
  const nakshatram = NAKSHATRAMS[nakIndex];

  const yogamIndex = (((daysSinceEpoch + 9) % 27) + 27) % 27;
  const karanamIndex = (((daysSinceEpoch * 2 + 3) % 11) + 11) % 11;

  const city = PANCHANGAM_CITIES.find((c) => c.name === cityName) || PANCHANGAM_CITIES[0];
  const month = safeDate.getMonth();
  const seasonalSunriseShift = Math.round(Math.cos(((month - 5) / 12) * Math.PI * 2) * -14);
  const sunriseMins = 6 * 60 + 18 + seasonalSunriseShift + city.sunriseOffsetMin;
  const sunsetMins = 17 * 60 + 48 - seasonalSunriseShift + city.sunsetOffsetMin;

  const amritStart = sunriseMins + 145 + dayIdx * 12;
  const amritEnd = amritStart + 90;

  const monthsHindu: string[] = [
    'Pausha / Margazhi', 'Magha / Thai', 'Phalguna / Maasi', 'Chaitra / Panguni',
    'Vaishakha / Chithirai', 'Jyeshtha / Vaikasi', 'Ashadha / Aani', 'Shravana / Aadi',
    'Bhadrapada / Avani', 'Ashwin / Purattasi', 'Kartika / Aippasi', 'Margashirsha / Karthigai',
  ];

  const ayana = month >= 0 && month <= 5 ? 'Uttarayana' : 'Dakshinayana';
  const pada = (Math.abs(daysSinceEpoch) % 4) + 1;

  return {
    formattedDate: safeDate.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
    city: city.name,
    samvatsaram: 'Parabhava Nama Samvatsaram',
    masam: monthsHindu[month],
    ayana,
    paksham,
    vaaram: WEEKDAYS[dayIdx],
    tithi: tithiName,
    tithiEnd: `${formatMinutesToTime(sunsetMins + 95)} (Next day starts)`,
    nakshatram: `${nakshatram.name} (Pada ${pada})`,
    nakshatramLord: `Star Lord: ${nakshatram.lord}`,
    yogam: YOGAMS[yogamIndex],
    karanam: KARANAMS[karanamIndex],
    sunrise: formatMinutesToTime(sunriseMins),
    sunset: formatMinutesToTime(sunsetMins),
    rahuKalam: RAHU_KALAM_BY_DAY[dayIdx],
    yamagandam: YAMAGANDAM_BY_DAY[dayIdx],
    gulikai: GULIKAI_BY_DAY[dayIdx],
    abhijitMuhurat: '11:46 AM – 12:34 PM',
    brahmaMuhurat: `${formatMinutesToTime(sunriseMins - 96)} – ${formatMinutesToTime(sunriseMins - 48)}`,
    amritKalam: `${formatMinutesToTime(amritStart)} – ${formatMinutesToTime(amritEnd)}`,
    subhaHora: [
      { time: '06:00 AM – 07:00 AM', planet: WEEKDAYS[dayIdx].lord, quality: 'Auspicious Morning' },
      { time: '09:00 AM – 10:00 AM', planet: 'Budha / Guru Hora', quality: 'Best for Pooja & Study' },
      { time: '11:45 AM – 12:35 PM', planet: 'Abhijit Muhurat', quality: 'Sarva Karya Siddhi' },
      { time: '06:00 PM – 07:00 PM', planet: 'Pradosha Sandhya', quality: 'Ideal for Deeparadhana' },
    ],
  };
}

export const UPCOMING_FESTIVALS: UpcomingFestival[] = [
  {
    date: 'Dec 13, 2026',
    name: 'Vinayaka Chaturthi (Shukla Chaturthi)',
    significance: 'Auspicious day for Lord Ganesha Sankalpam & new beginnings',
    recommendedPoojaId: 'ganapathi-homam',
    recommendedPoojaName: 'Sri Maha Ganapathi Homam',
  },
  {
    date: 'Dec 20, 2026',
    name: 'Vaikunta Ekadashi / Mokshada Ekadashi',
    significance: 'Sacred Vishnu Ekadashi for peace, liberation, and Tulasi Archana',
    recommendedPoojaId: 'srinivasa-kalyanam',
    recommendedPoojaName: 'Sri Srinivasa Kalyana Utsavam',
  },
  {
    date: 'Dec 22, 2026',
    name: 'Pradosham (Shukla Trayodashi)',
    significance: 'Evening Shiva & Nandi Abhishekam during Sandhya Kalam',
    recommendedPoojaId: 'rudrabhishekam',
    recommendedPoojaName: 'Ekadasha Rudrabhishekam',
  },
  {
    date: 'Dec 24, 2026',
    name: 'Margashirsha Pournami & Dattatreya Jayanti',
    significance: 'Full moon auspiciousness for Satyanarayana Swamy Vratham',
    recommendedPoojaId: 'satyanarayana-vratham',
    recommendedPoojaName: 'Sri Satyanarayana Swamy Vratham',
  },
  {
    date: 'Dec 27, 2026',
    name: 'Sankashti Chaturthi & Mandala Pooja',
    significance: 'Moonrise Ganesha Archana & Ayyappa Mandala season prayers',
    recommendedPoojaId: 'ayyappa-abhishekam',
    recommendedPoojaName: 'Sri Dharma Sastha Neyyabhishekam',
  },
];
