export interface MonthlyPoojaTemple {
  id: string;
  name: string;
  location: string;
  deity: string;
  price: number;
  description: string;
  imageSrc?: string;
}

export interface MonthlyPoojaItem {
  id: string;
  title: string;
  description: string;
  details: string;
  poojaId: string;
  temples: MonthlyPoojaTemple[];
}

export const MONTHLY_POOJAS: MonthlyPoojaItem[] = [
  {
    id: "sashti",
    title: "Sashti Pooja",
    description:
      "Sashti is observed in honour of Lord Murugan. Devotees fast and pray on this monthly observance, seeking blessings and strength.",
    details:
      "Sashti falls on the sixth lunar day and is especially significant to devotees of Lord Murugan. Special observances are held during Skanda Sashti, including at the Dhandayudapani Temple in Palani.",
    poojaId: "subramanya-sarpa-dosha",
    temples: [
      {
        id: "tiruttani-subramanya",
        name: "Subramanya Swamy Temple, Tiruttani",
        location: "Tiruttani, Tamil Nadu",
        deity: "Lord Subramanyaswamy",
        price: 250,
        description:
          "Offer monthly Sashti prayers to Lord Subramanya at the sacred Tiruttani hill temple.",
      },
      {
        id: "palani-dandayudapani",
        name: "Dandayudapani Temple, Palani",
        location: "Palani, Tamil Nadu",
        deity: "Lord Dandayudapani",
        price: 250,
        description:
          "Perform a Sashti archana to Lord Murugan at the renowned Palani hill shrine.",
      },
      {
        id: "tiruchendur-balasubramanya",
        name: "Balasubramanya Swamy Temple, Tiruchendur",
        location: "Tiruchendur, Tamil Nadu",
        deity: "Lord Balasubramanya",
        price: 250,
        description:
          "Offer prayers to Lord Murugan at Tiruchendur on the monthly Sashti day.",
      },
    ],
  },
  {
    id: "chadurthi",
    title: "Chadurthi Pooja",
    description:
      "Chadurthi honours Lord Ganesha and is observed twice each lunar month. Devotees pray for wisdom and auspicious beginnings.",
    details:
      "Chadurthi occurs during both the waxing and waning phases of the moon. Devotees worship Lord Vinayaga for clarity, the removal of obstacles, and success in new endeavours.",
    poojaId: "ganapathi-homam",
    temples: [
      {
        id: "pillaiyarpatti-vinayagar",
        name: "Karpaga Vinayagar Temple, Pillaiyarpatti",
        location: "Pillaiyarpatti, Tamil Nadu",
        deity: "Lord Karpaga Vinayagar",
        price: 250,
        imageSrc: "/images/temples/pillaiyarpatti.svg",
        description:
          "Offer a Chadurthi archana to the ancient rock-cut shrine of Karpaga Vinayagar.",
      },
    ],
  },
  {
    id: "pradosham",
    title: "Pradosham Pooja",
    description:
      "Pradosham is a twice-monthly observance dedicated to Lord Shiva, traditionally marked with evening prayers and worship.",
    details:
      "Observed on Trayodashi, Pradosham is a sacred twilight period for worship of Lord Shiva. Devotees offer prayers and abhishekam for peace and spiritual wellbeing.",
    poojaId: "rudrabhishekam",
    temples: [
      {
        id: "kashi-vishwanath-pradosham",
        name: "Kashi Vishwanath Temple",
        location: "Varanasi, Uttar Pradesh",
        deity: "Lord Vishwanath",
        price: 250,
        imageSrc: "/images/temples/kashi.svg",
        description:
          "Offer Pradosham prayers and Rudrabhishekam to Lord Vishwanath in Kashi.",
      },
      {
        id: "rameswaram-pradosham",
        name: "Ramanathaswamy Temple",
        location: "Rameswaram, Tamil Nadu",
        deity: "Lord Ramanathaswamy",
        price: 250,
        imageSrc: "/images/temples/rameswaram.svg",
        description:
          "Perform an evening Pradosham archana at the sacred Ramanathaswamy shrine.",
      },
      {
        id: "srisailam-pradosham",
        name: "Mallikarjuna Swamy Temple",
        location: "Srisailam, Andhra Pradesh",
        deity: "Lord Mallikarjuna",
        price: 250,
        imageSrc: "/images/temples/srisailam.svg",
        description:
          "Offer Pradosham worship to Lord Mallikarjuna at the Srisailam Jyotirlinga.",
      },
    ],
  },
  {
    id: "ekadasi",
    title: "Ekadasi Pooja",
    description:
      "Ekadasi is a monthly day of special importance to Vaishnavites, dedicated to prayer and worship of Lord Vishnu.",
    details:
      "The eleventh lunar day is observed by many devotees through fasting, prayer, and recitation in honour of Lord Vishnu. Select a temple seva to offer your family sankalpam.",
    poojaId: "satyanarayana-vratham",
    temples: [
      {
        id: "tirumala-ekadasi",
        name: "Sri Venkateswara Swamy Temple",
        location: "Tirumala, Andhra Pradesh",
        deity: "Lord Venkateswara",
        price: 250,
        imageSrc: "/images/temples/tirumala.svg",
        description:
          "Offer Ekadasi prayers to Lord Venkateswara at the sacred Tirumala shrine.",
      },
      {
        id: "annavaram-ekadasi",
        name: "Sri Satyanarayana Swamy Temple",
        location: "Annavaram, Andhra Pradesh",
        deity: "Lord Satyanarayana Swamy",
        price: 250,
        imageSrc: "/images/temples/annavaram.svg",
        description:
          "Perform a Vishnu-focused Ekadasi archana at the Ratnagiri hill temple.",
      },
    ],
  },
];
