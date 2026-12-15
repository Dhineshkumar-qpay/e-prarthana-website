'use client';

import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Mail,
  Send,
  Sparkles,
  X,
} from 'lucide-react';

interface DeityGalleryPhoto {
  id: string;
  title: string;
  caption: string;
  src: string;
}

interface DeityGalleryCategory {
  id: string;
  name: string;
  subtitle: string;
  photos: DeityGalleryPhoto[];
}

const ITEMS_PER_PAGE = 9;

const DEITY_GALLERIES: DeityGalleryCategory[] = [
  {
    id: 'amman',
    name: 'Amman',
    subtitle: 'Sri Meenakshi, Abirami, Kamakshi & Shakti Devi Darshan',
    photos: [
      {
        id: 'amman-1',
        title: 'Abirami - Thirukadaiyur 1',
        caption: 'Sri Abirami Amman Thirukadaiyur sacred darshan.',
        src: '/images/gallery/amman.jpg',
      },
      {
        id: 'amman-2',
        title: 'Abirami - Thirukadaiyur 2',
        caption: 'Pournami Abirami Anthathi Archana alankaram.',
        src: '/images/temples/madurai.svg',
      },
      {
        id: 'amman-3',
        title: 'Abirami - Thirukadaiyur 3',
        caption: 'Golden crown and floral garland darshan of Sri Abirami Devi.',
        src: '/images/gallery/amman.jpg',
      },
      {
        id: 'amman-4',
        title: 'Amirtha Palavalli Thaiyar',
        caption: 'Graceful Friday alankaram of Sri Amirtha Palavalli Thaiyar.',
        src: '/images/packages/lakshmi-kubera-pooja.jpg',
      },
      {
        id: 'amman-5',
        title: 'Meenakshi Amman - Madurai',
        caption: 'Madurai Arulmigu Meenakshi Sundareswarar Devi darshan.',
        src: '/images/gallery/amman.jpg',
      },
      {
        id: 'amman-6',
        title: 'Kamakshi Amman - Kanchipuram',
        caption: 'Kanchi Sri Kamakshi Devi golden chariot sevas.',
        src: '/images/temples/srisailam.svg',
      },
      {
        id: 'amman-7',
        title: 'Karpagambal - Mylapore',
        caption: 'Sacred Mylapore Sri Karpagambal Amman festival alankaram.',
        src: '/images/gallery/amman.jpg',
      },
      {
        id: 'amman-8',
        title: 'Akilandeswari - Thiruvanaikaval',
        caption: 'Pancha Boodha Appu Sthalam Devi darshan.',
        src: '/images/temples/madurai.svg',
      },
      {
        id: 'amman-9',
        title: 'Bhramaramba - Srisailam',
        caption: 'Maha Shakti Peetha Sri Bhramaramba Devi shrine.',
        src: '/images/temples/srisailam.svg',
      },
      {
        id: 'amman-10',
        title: 'Samayapuram Mariamman',
        caption: 'Sacred flower alankaram of Sri Samayapuram Mariamman.',
        src: '/images/gallery/amman.jpg',
      },
      {
        id: 'amman-11',
        title: 'Mookambika Devi - Kollur',
        caption: 'Navaratri special Devi Saraswati & Mookambika darshan.',
        src: '/images/packages/lakshmi-kubera-pooja.jpg',
      },
      {
        id: 'amman-12',
        title: 'Chamundeshwari - Mysuru',
        caption: 'Hilltop Shakti shrine illumination and deepam aradhana.',
        src: '/images/temples/madurai.svg',
      },
    ],
  },
  {
    id: 'krishna',
    name: 'Krishna',
    subtitle: 'Sri Venugopala Krishna, Guruvayurappan & Udupi',
    photos: [
      {
        id: 'krishna-1',
        title: 'Venugopala Krishna - Flute Darshan',
        caption: 'Lord Krishna playing the bamboo flute under warm temple lamps.',
        src: '/images/gallery/krishna.jpg',
      },
      {
        id: 'krishna-2',
        title: 'Guruvayurappan - Guruvayur',
        caption: 'Sacred Nirmalya Darshan of Sri Guruvayurappan.',
        src: '/images/gallery/krishna.jpg',
      },
      {
        id: 'krishna-3',
        title: 'Rajagopalaswamy - Mannargudi',
        caption: 'Dakshina Dwaraka Sri Rajagopalaswamy golden alankaram.',
        src: '/images/packages/religious-tour.jpg',
      },
      {
        id: 'krishna-4',
        title: 'Udupi Sri Krishna Matha',
        caption: 'Kanakana Kindi darshan of Bala Krishna.',
        src: '/images/temples/tirumala.svg',
      },
      {
        id: 'krishna-5',
        title: 'Parthasarathy Swamy - Triplicane',
        caption: 'Divya Desam Sri Venkatakrishnan Triplicane darshan.',
        src: '/images/gallery/krishna.jpg',
      },
      {
        id: 'krishna-6',
        title: 'Bala Krishna - Navaneetha Seva',
        caption: 'Gokulashtami special butter and tulasi alankaram.',
        src: '/images/packages/religious-tour.jpg',
      },
      {
        id: 'krishna-7',
        title: 'Dwarkadhish - Dwarka Shrine',
        caption: 'Sacred Jagat Mandir evening Mangala Aarti darshan.',
        src: '/images/temples/annavaram.svg',
      },
      {
        id: 'krishna-8',
        title: 'Banke Bihari - Vrindavan',
        caption: 'Festive phool bangla floral darshan in Vrindavan.',
        src: '/images/gallery/krishna.jpg',
      },
      {
        id: 'krishna-9',
        title: 'Panduranga Vittala - Pandharpur',
        caption: 'Ashadhi Ekadashi Vithoba Rukmini darshan.',
        src: '/images/temples/tirumala.svg',
      },
      {
        id: 'krishna-10',
        title: 'Santhana Gopala Krishna',
        caption: 'Auspicious Sankalpam alankaram for family blessings.',
        src: '/images/gallery/krishna.jpg',
      },
    ],
  },
  {
    id: 'ganesh',
    name: 'Ganesh',
    subtitle: 'Sri Maha Ganapathi & Karpaga Vinayagar',
    photos: [
      {
        id: 'ganesh-1',
        title: 'Maha Ganapathi - Blessing Form',
        caption: 'Sri Maha Ganapathi blessing auspicious new beginnings.',
        src: '/images/ganesha-blessing.jpg',
      },
      {
        id: 'ganesh-2',
        title: 'Karpaga Vinayagar - Pillaiyarpatti',
        caption: 'Ancient rock-cut Karpaga Vinayagar temple shrine.',
        src: '/images/temples/pillaiyarpatti.svg',
      },
      {
        id: 'ganesh-3',
        title: 'Ucchi Pillayar - Tiruchirappalli',
        caption: 'Rockfort hilltop Vinayagar shrine darshan.',
        src: '/images/ganesha-blessing.jpg',
      },
      {
        id: 'ganesh-4',
        title: 'Siddhivinayak - Mumbai',
        caption: 'Tuesday Sankashti Chaturthi golden sanctum darshan.',
        src: '/images/temples/pillaiyarpatti.svg',
      },
      {
        id: 'ganesh-5',
        title: 'Kanipakam Varasiddhi Vinayaka',
        caption: 'Swayambhu Sri Varasiddhi Vinayaka Swamy shrine.',
        src: '/images/ganesha-blessing.jpg',
      },
      {
        id: 'ganesh-6',
        title: 'Manakula Vinayagar - Puducherry',
        caption: 'Chaturthi special modaka and floral garlands.',
        src: '/images/packages/yearly-subscription.jpg',
      },
      {
        id: 'ganesh-7',
        title: 'Swetha Vinayagar - Thiruvalanchuzhi',
        caption: 'Sacred white foam Vinayagar traditional worship.',
        src: '/images/ganesha-blessing.jpg',
      },
      {
        id: 'ganesh-8',
        title: 'Ashtavinayak - Morgaon',
        caption: 'Mayureshwar Ganapathi traditional aarti darshan.',
        src: '/images/temples/pillaiyarpatti.svg',
      },
      {
        id: 'ganesh-9',
        title: 'Vighnaharta Ganapathi Homam',
        caption: 'Sacred Ganapathi Homam and Sankalpam lamp arrangement.',
        src: '/images/ganesha-blessing.jpg',
      },
    ],
  },
  {
    id: 'lakshmi',
    name: 'Lakshmi',
    subtitle: 'Sri Mahalakshmi, Ashtalakshmi & Kubera Shrine',
    photos: [
      {
        id: 'lakshmi-1',
        title: 'Ashtalakshmi - Besant Nagar',
        caption: 'Ocean-side shrine of all eight forms of Goddess Lakshmi.',
        src: '/images/packages/lakshmi-kubera-pooja.jpg',
      },
      {
        id: 'lakshmi-2',
        title: 'Sri Lakshmi Kubera Kalash',
        caption: 'Pournami golden kalash and lotus prosperity altar.',
        src: '/images/packages/lakshmi-kubera-pooja.jpg',
      },
      {
        id: 'lakshmi-3',
        title: 'Padmavathi Ammavaru - Tiruchanur',
        caption: 'Alamelumangapuram Sri Padmavathi Devi Friday seva.',
        src: '/images/gallery/amman.jpg',
      },
      {
        id: 'lakshmi-4',
        title: 'Kanakadhara Mahalakshmi',
        caption: 'Auspicious Adi Shankara Kanakadhara Stotram archana.',
        src: '/images/packages/lakshmi-kubera-pooja.jpg',
      },
      {
        id: 'lakshmi-5',
        title: 'Kolhapur Sri Mahalakshmi',
        caption: 'Karveer Nivasini Ambabai Shakti Peetha darshan.',
        src: '/images/temples/annavaram.svg',
      },
      {
        id: 'lakshmi-6',
        title: 'Ranganayaki Thaiyar - Srirangam',
        caption: 'Panguni Uthiram special Sri Ranganayaki darshan.',
        src: '/images/gallery/amman.jpg',
      },
      {
        id: 'lakshmi-7',
        title: 'Deepavali Kedara Gauri & Lakshmi',
        caption: 'Festive brass lamps, lotus petals, and kumkum offerings.',
        src: '/images/packages/lakshmi-kubera-pooja.jpg',
      },
      {
        id: 'lakshmi-8',
        title: 'Golden Yantra & Coin Blessings',
        caption: 'Blessed Kubera Coin and Sri Suktam Kumkumarchana.',
        src: '/images/packages/yearly-subscription.jpg',
      },
      {
        id: 'lakshmi-9',
        title: 'Gajalakshmi Sacred Alankaram',
        caption: 'Traditional Friday evening prosperity darshan.',
        src: '/images/packages/lakshmi-kubera-pooja.jpg',
      },
    ],
  },
  {
    id: 'shiva',
    name: 'Shiva',
    subtitle: 'Kashi Vishwanath, Rameswaram & Pancha Boodha',
    photos: [
      {
        id: 'shiva-1',
        title: 'Kashi Vishwanath Jyotirlinga',
        caption: 'Sacred golden shikhara on the banks of River Ganga.',
        src: '/images/temples/kashi.svg',
      },
      {
        id: 'shiva-2',
        title: 'Ramanathaswamy - Rameswaram',
        caption: 'Island Jyotirlinga and sacred corridors darshan.',
        src: '/images/temples/rameswaram.svg',
      },
      {
        id: 'shiva-3',
        title: 'Arunachaleswarar - Thiruvannamalai',
        caption: 'Pancha Boodha Agni Sthalam Karthigai Deepam shrine.',
        src: '/images/temples/kashi.svg',
      },
      {
        id: 'shiva-4',
        title: 'Thillai Natarajar - Chidambaram',
        caption: 'Chit Sabha Akasha Lingam cosmic dance sanctum.',
        src: '/images/temples/rameswaram.svg',
      },
      {
        id: 'shiva-5',
        title: 'Kalahastinathar - Sri Kalahasti',
        caption: 'Vaayu Lingam Rahu-Ketu Pariharam shrine.',
        src: '/images/temples/srisailam.svg',
      },
      {
        id: 'shiva-6',
        title: 'Mallikarjuna Swamy - Srisailam',
        caption: 'Nallamala Hills Jyotirlinga Rudrabhishekam.',
        src: '/images/temples/srisailam.svg',
      },
      {
        id: 'shiva-7',
        title: 'Brihadeeswarar - Thanjavur',
        caption: 'Chola architectural marvel Big Temple Lingam.',
        src: '/images/temples/kashi.svg',
      },
      {
        id: 'shiva-8',
        title: 'Kapaleeshwarar - Mylapore',
        caption: 'Arubathu Moovar & Pradosham Nandikeswarar seva.',
        src: '/images/temples/rameswaram.svg',
      },
      {
        id: 'shiva-9',
        title: 'Ekambaranathar - Kanchipuram',
        caption: 'Prithvi Lingam temple tower and mango tree shrine.',
        src: '/images/temples/madurai.svg',
      },
    ],
  },
  {
    id: 'murugan',
    name: 'Murugan',
    subtitle: 'Aaru Padai Veedu & Kukke Subramanya',
    photos: [
      {
        id: 'murugan-1',
        title: 'Dhandayuthapani - Palani Hills',
        caption: 'Sacred Panchamritam Abhishekam at Palani Murugan.',
        src: '/images/temples/kukke.svg',
      },
      {
        id: 'murugan-2',
        title: 'Senthil Andavar - Tiruchendur',
        caption: 'Seashore Padai Veedu Sri Balasubramanya shrine.',
        src: '/images/temples/rameswaram.svg',
      },
      {
        id: 'murugan-3',
        title: 'Swaminathaswamy - Swamimalai',
        caption: 'Fourth Padai Veedu Pranava Mantra Upadesam.',
        src: '/images/temples/pillaiyarpatti.svg',
      },
      {
        id: 'murugan-4',
        title: 'Subramanya Swamy - Tiruttani',
        caption: 'Fifth Padai Veedu Shanthi Sthalam darshan.',
        src: '/images/temples/tirumala.svg',
      },
      {
        id: 'murugan-5',
        title: 'Thiruparankundram Murugan',
        caption: 'First Padai Veedu cave temple near Madurai.',
        src: '/images/temples/madurai.svg',
      },
      {
        id: 'murugan-6',
        title: 'Kukke Sri Subramanya',
        caption: 'Ashlesha Bali and Shashti Vel Archana shrine.',
        src: '/images/temples/kukke.svg',
      },
    ],
  },
  {
    id: 'venkateswara',
    name: 'Venkateswara',
    subtitle: 'Tirumala Balaji & Divya Desam',
    photos: [
      {
        id: 'venkateswara-1',
        title: 'Sri Venkateswara - Tirumala',
        caption: 'Ananda Nilayam golden vimana in the Seven Hills.',
        src: '/images/temples/tirumala.svg',
      },
      {
        id: 'venkateswara-2',
        title: 'Srinivasa Kalyana Utsavam',
        caption: 'Celestial wedding darshan of Lord Balaji & Padmavathi.',
        src: '/images/packages/religious-tour.jpg',
      },
      {
        id: 'venkateswara-3',
        title: 'Satyanarayana Swamy - Annavaram',
        caption: 'Ratnagiri Hill shrine famous for Pournami Vratham.',
        src: '/images/temples/annavaram.svg',
      },
      {
        id: 'venkateswara-4',
        title: 'Ranganathaswamy - Srirangam',
        caption: 'Bhooloka Vaikuntam Periya Perumal darshan.',
        src: '/images/temples/tirumala.svg',
      },
      {
        id: 'venkateswara-5',
        title: 'Oppiliappan Koil - Kumbakonam',
        caption: 'Divya Desam Sri Uppiliappan & Bhoomi Devi shrine.',
        src: '/images/temples/annavaram.svg',
      },
      {
        id: 'venkateswara-6',
        title: 'Alagar Kovil - Kallazhagar',
        caption: 'Chithirai festival Sri Sundararaja Perumal darshan.',
        src: '/images/temples/madurai.svg',
      },
    ],
  },
  {
    id: 'ayyappa',
    name: 'Ayyappa',
    subtitle: 'Sabarimala Sri Dharma Sastha',
    photos: [
      {
        id: 'ayyappa-1',
        title: 'Sabarimala Sannidhanam',
        caption: 'Pathinettam Padi and golden roof sanctum.',
        src: '/images/temples/sabarimala.svg',
      },
      {
        id: 'ayyappa-2',
        title: 'Mandala Neyyabhishekam',
        caption: 'Sacred pure cow ghee abhishekam seva.',
        src: '/images/packages/yearly-subscription.jpg',
      },
      {
        id: 'ayyappa-3',
        title: 'Kulathupuzha Bala Sastha',
        caption: 'One of the ancient five Sastha shrines of Kerala.',
        src: '/images/temples/sabarimala.svg',
      },
      {
        id: 'ayyappa-4',
        title: 'Aryankavu Dharma Sastha',
        caption: 'Sacred Western Ghats Sastha kshetram darshan.',
        src: '/images/temples/srisailam.svg',
      },
      {
        id: 'ayyappa-5',
        title: 'Achankovil Sastha Shrine',
        caption: 'Traditional medicinal prasadam and pushpabhishekam.',
        src: '/images/temples/sabarimala.svg',
      },
      {
        id: 'ayyappa-6',
        title: 'Erumely Petta Thullal Shrine',
        caption: 'Mandala pilgrimage traditional starting sanctuary.',
        src: '/images/packages/religious-tour.jpg',
      },
    ],
  },
];

export default function ImageGalleryPage() {
  const [selectedGodId, setSelectedGodId] = useState<string>(DEITY_GALLERIES[0].id);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [enlargedPhoto, setEnlargedPhoto] = useState<DeityGalleryPhoto | null>(
    null
  );
  const [yourEmail, setYourEmail] = useState<string>('');
  const [friendEmail, setFriendEmail] = useState<string>('');
  const [sentConfirmation, setSentConfirmation] = useState<string>('');

  const selectedGod =
    DEITY_GALLERIES.find((god) => god.id === selectedGodId) || DEITY_GALLERIES[0];

  const totalPages = Math.max(
    1,
    Math.ceil(selectedGod.photos.length / ITEMS_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const pagedPhotos = selectedGod.photos.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  useEffect(() => {
    if (!enlargedPhoto) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setEnlargedPhoto(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enlargedPhoto]);

  const handleSelectGod = (godId: string) => {
    setSelectedGodId(godId);
    setCurrentPage(1);
    setEnlargedPhoto(null);
    setSentConfirmation('');
  };

  const handleOpenEnlarged = (photo: DeityGalleryPhoto) => {
    setEnlargedPhoto(photo);
    setSentConfirmation('');
  };

  const handleSendToFriend = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!enlargedPhoto) return;
    setSentConfirmation(
      `Sacred ${selectedGod.name} image ("${enlargedPhoto.title}") has been sent from ${yourEmail.trim()} to ${friendEmail.trim()}.`
    );
    setFriendEmail('');
  };

  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">Sacred Image Gallery</h1>
          <p className="ep-page-banner-desc">
            Select a deity category below, click any devotional image to enlarge, and share blessings with a friend via email.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <div className="ep-gallery-god-tabs" role="tablist" aria-label="Gods Image List">
            {DEITY_GALLERIES.map((god) => {
              const isActive = god.id === selectedGod.id;
              return (
                <button
                  key={god.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`ep-gallery-god-btn ${
                    isActive ? 'ep-gallery-god-btn-active' : ''
                  }`}
                  onClick={() => handleSelectGod(god.id)}
                >
                  <ImageIcon size={15} />
                  <span>{god.name}</span>
                </button>
              );
            })}
          </div>

          <div className="ep-gallery-board">
            <div className="ep-gallery-board-top">
              <h2 className="ep-gallery-board-title">
                {selectedGod.name} Images ({selectedGod.photos.length})
              </h2>

              <div className="ep-gallery-pagination" aria-label="Gallery pages">
                <span className="ep-gallery-pages-label">Pages</span>
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                  (pageNum) => (
                    <button
                      key={pageNum}
                      type="button"
                      className={`ep-gallery-page-num ${
                        pageNum === safePage ? 'ep-gallery-page-num-active' : ''
                      }`}
                      onClick={() => setCurrentPage(pageNum)}
                      aria-current={pageNum === safePage ? 'page' : undefined}
                    >
                      {pageNum}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="ep-gallery-board-subbar">
              <p className="ep-gallery-hint-text">
                <Sparkles size={14} />
                <span>
                  Click on an image to view the enlarged image and send to your friend
                </span>
              </p>

              <div className="ep-gallery-nav-links">
                {safePage > 1 && (
                  <button
                    type="button"
                    className="ep-gallery-nav-link"
                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  >
                    <ChevronLeft size={15} />
                    <span>Prev page</span>
                  </button>
                )}
                {safePage < totalPages && (
                  <button
                    type="button"
                    className="ep-gallery-nav-link"
                    onClick={() =>
                      setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                    }
                  >
                    <span>Next page</span>
                    <ChevronRight size={15} />
                  </button>
                )}
              </div>
            </div>

            <div className="ep-gallery-table-grid">
              {pagedPhotos.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  className="ep-gallery-table-cell"
                  onClick={() => handleOpenEnlarged(photo)}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="ep-gallery-cell-thumb"
                  />
                  <span className="ep-gallery-cell-link">{photo.title}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {enlargedPhoto && (
        <div
          className="ep-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={enlargedPhoto.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setEnlargedPhoto(null);
            }
          }}
        >
          <div className="ep-modal ep-gallery-modal">
            <div className="ep-modal-header">
              <h2 className="ep-modal-title">
                {selectedGod.name} — {enlargedPhoto.title}
              </h2>
              <button
                type="button"
                className="ep-close-btn"
                onClick={() => setEnlargedPhoto(null)}
                aria-label="Close enlarged image dialog"
              >
                <X size={20} />
              </button>
            </div>

            <div className="ep-modal-body ep-gallery-modal-body">
              <div className="ep-gallery-enlarged-wrap">
                <div className="ep-gallery-enlarged-frame">
                  <img
                    src={enlargedPhoto.src}
                    alt={enlargedPhoto.title}
                    className="ep-gallery-enlarged-img"
                  />
                </div>
                <p className="ep-gallery-main-caption">{enlargedPhoto.caption}</p>
              </div>

              <div className="ep-gallery-modal-send">
                <span className="ep-section-eyebrow">
                  <Mail size={14} /> Send Image to Friend
                </span>
                <h3 className="ep-card-section-title">Share via Email</h3>

                {sentConfirmation && (
                  <div className="ep-success-banner">
                    <CheckCircle2 size={16} /> {sentConfirmation}
                  </div>
                )}

                <form className="ep-form-stack" onSubmit={handleSendToFriend}>
                  <div className="ep-form-field">
                    <label htmlFor="gallery-your-email" className="ep-label">
                      Your email address
                    </label>
                    <input
                      id="gallery-your-email"
                      type="email"
                      className="ep-input"
                      placeholder="you@example.com"
                      value={yourEmail}
                      onChange={(e) => {
                        setYourEmail(e.target.value);
                        setSentConfirmation('');
                      }}
                      required
                    />
                  </div>

                  <div className="ep-form-field">
                    <label htmlFor="gallery-friend-email" className="ep-label">
                      Your Friend&apos;s email
                    </label>
                    <input
                      id="gallery-friend-email"
                      type="email"
                      className="ep-input"
                      placeholder="friend@example.com"
                      value={friendEmail}
                      onChange={(e) => {
                        setFriendEmail(e.target.value);
                        setSentConfirmation('');
                      }}
                      required
                    />
                  </div>

                  <button type="submit" className="ep-btn ep-btn-primary ep-btn-full">
                    <Send size={16} />
                    <span>Send Image</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
