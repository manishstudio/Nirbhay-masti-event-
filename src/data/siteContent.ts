export type ThemeName = 'festive' | 'midnight';
export type MotionPreference = 'smooth' | 'reduced';

export interface NavItem {
  label: string;
  href: string;
}

export type ServiceArtworkKey =
  | 'birthday'
  | 'wedding'
  | 'school'
  | 'festival'
  | 'corporate'
  | 'opening';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  details: string;
  highlights: string[];
  artworkKey: ServiceArtworkKey;
}

export type MascotIllustrationKey =
  | 'black-gorilla'
  | 'grey-gorilla'
  | 'panda'
  | 'lion'
  | 'teddy'
  | 'elephant';

export type MascotImageFit = 'auto' | 'contain' | 'cover';

export type GalleryFilterKey = 'all' | 'birthdays' | 'weddings' | 'schools-public';

export interface MascotPreviewSlot {
  id: string;
  slotCode: string;
  name: string;
  characterType: string;
  idealFor: string;
  accentTone: 'purple' | 'orange' | 'yellow' | 'cyan';
  illustrationKey: MascotIllustrationKey;
  /**
   * Primary real costume photograph path (supports transparent PNG, WebP, or JPG).
   * Example: '/images/mascots/black-gorilla.png'
   * Leave undefined until actual costume photography is added.
   */
  imageUrl?: string;
  /** Optional WebP image path for progressive <picture> delivery alongside imageUrl. */
  webpUrl?: string;
  /** Descriptive accessible alt text used when a real mascot photograph is displayed. */
  imageAlt: string;
  /** 'auto' uses contain for transparent PNG cutouts and cover for JPG/WebP photos. */
  imageFit?: MascotImageFit;
  /** CSS object-position value (e.g. '50% 20%' keeps mascot faces framed cleanly). */
  imagePosition?: string;
  /** Centralized suggested local asset path for easy photo drop-in later. */
  suggestedAssetPath: string;
  filterTags: Exclude<GalleryFilterKey, 'all'>[];
  summary: string;
  suitableEvents: string[];
}

export interface BookingStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface AboutGuidePage {
  id: string;
  tabLabel: string;
  title: string;
  summary: string;
  points: {
    heading: string;
    detail: string;
  }[];
}

export const BRAND = {
  name: 'Nirbhay Masti Events',
  tagline: 'Har Celebration Mein Masti!',
  category: 'Mascot Dance & All-Event Entertainment',
  location: 'Kosi Kalan, Mathura, Uttar Pradesh, India',
  shortDescription:
    'Animal and cartoon mascot dance performances for celebrations across Kosi Kalan, Mathura, and nearby areas.',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Our Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
  { label: 'About Us', href: '#about' },
];

export const HERO_CONTENT = {
  heading: 'Bring Your Celebrations to Life!',
  secondaryCta: 'Plan Your Event',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'birthday-parties',
    number: '01',
    title: 'Birthday Parties',
    category: 'Kids & Family',
    shortDescription:
      'Lively mascot entries, upbeat dances, and joyful photo moments around the cake table.',
    details:
      'Friendly animal and cartoon characters welcome guests, dance with children during cake-cutting, and pose for memorable family photos.',
    highlights: [
      'Grand character entry and guest greeting',
      'Upbeat mascot dance sessions for kids',
      'Fun group photos around the cake table',
    ],
    artworkKey: 'birthday',
  },
  {
    id: 'weddings-family',
    number: '02',
    title: 'Weddings & Family Celebrations',
    category: 'Baraat & Sangeet',
    shortDescription:
      'Playful character appearances that energize baraat welcomes, sangeet nights, and receptions.',
    details:
      'Energetic mascot performers entertain children, join festive dance circles, and bring warm smiles to guests throughout family milestones.',
    highlights: [
      'Playful guest welcome at venue entrances',
      'Festive dance participation with family',
      'Kid-friendly engagement during receptions',
    ],
    artworkKey: 'wedding',
  },
  {
    id: 'school-college',
    number: '03',
    title: 'School & College Events',
    category: 'Annual Days & Fests',
    shortDescription:
      'Cheerful stage acts and crowd interaction for annual functions, sports days, and campus fests.',
    details:
      'Safe, energetic mascot appearances that rally student excitement during annual celebrations, cultural programs, and sports meets.',
    highlights: [
      'Cheerful stage entries and crowd cheering',
      'Kid-safe, campus-friendly performances',
      'Photo corners for students and teachers',
    ],
    artworkKey: 'school',
  },
  {
    id: 'festivals-occasions',
    number: '04',
    title: 'Festivals & Special Occasions',
    category: 'Community Gatherings',
    shortDescription:
      'Colorful character dances for neighborhood fairs, society programs, and holiday celebrations.',
    details:
      'Festive mascot performances that draw families together, brighten cultural stages, and keep community celebrations lively.',
    highlights: [
      'Festive dance appearances on stage',
      'Walk-around interaction for families',
      'Flexible timing for society programs',
    ],
    artworkKey: 'festival',
  },
  {
    id: 'corporate-promotions',
    number: '05',
    title: 'Corporate Events & Promotions',
    category: 'Activations & Family Days',
    shortDescription:
      'Eye-catching mascot appearances that draw footfall, energize promotions, and brighten family days.',
    details:
      'Approachable mascot performers greet visitors, invite photos, and create friendly local attention during retail drives and company gatherings.',
    highlights: [
      'High-visibility promotional appearances',
      'Friendly visitor engagement and photos',
      'Punctual, coordinated event scheduling',
    ],
    artworkKey: 'corporate',
  },
  {
    id: 'grand-openings',
    number: '06',
    title: 'Grand Openings & Public Events',
    category: 'Store Launches',
    shortDescription:
      'High-energy storefront welcomes and mascot dances that turn shop launches into celebrations.',
    details:
      'Cheerful characters greet passersby, celebrate ribbon-cutting moments, and bring joyful crowd energy right outside your new venue.',
    highlights: [
      'Storefront welcomes that attract visitors',
      'Celebratory energy for ribbon cuttings',
      'Family-friendly entertainment during launch hours',
    ],
    artworkKey: 'opening',
  },
];

export const BOOKING_STEPS: BookingStep[] = [
  {
    number: '01',
    title: 'Choose Event & Mascot',
    description: 'Pick your celebration type and favorite character from our lineup.',
  },
  {
    number: '02',
    title: 'Share Date & Venue',
    description: 'Send your event date, location, and timing through our enquiry form.',
  },
  {
    number: '03',
    title: 'Enjoy Live Masti',
    description: 'Our team arrives on time for upbeat mascot dances and guest photos.',
  },
];

export const ABOUT_CONTENT = {
  kicker: 'About Us',
  heading: 'Cheerful mascot entertainment in Kosi Kalan & Mathura.',
  shortSummary:
    'Nirbhay Masti Events brings energetic animal and cartoon mascot dance performances to birthdays, weddings, schools, festivals, and grand openings across Kosi Kalan, Mathura, Uttar Pradesh.',
  audiences: [
    {
      title: 'Families & Hosts',
      description: 'Kid-friendly fun for birthdays, weddings, and family gatherings.',
    },
    {
      title: 'Schools & Colleges',
      description: 'Safe stage appearances for annual functions and campus fests.',
    },
    {
      title: 'Businesses & Planners',
      description: 'High-visibility mascot welcomes for store launches and public events.',
    },
  ],
};

/**
 * Multi-page factual Learn More guide for About Us.
 * Contains strictly verified details about Nirbhay Masti Events (no fabricated metrics or claims).
 */
export const ABOUT_LEARN_MORE_PAGES: AboutGuidePage[] = [
  {
    id: 'brand-area',
    tabLabel: 'Overview',
    title: 'About Nirbhay Masti Events — Kosi Kalan, Mathura',
    summary:
      'Nirbhay Masti Events ("Har Celebration Mein Masti!") is a Mascot Dance & All-Event Entertainment brand based in Kosi Kalan, Mathura, Uttar Pradesh, India.',
    points: [
      {
        heading: 'Local Entertainment in Kosi Kalan & Mathura',
        detail:
          'We provide lively animal and cartoon mascot dance performances for celebrations across Kosi Kalan, Mathura, and nearby locations in Uttar Pradesh.',
      },
      {
        heading: 'Who We Entertain',
        detail:
          'Our shows are tailored for families, birthday hosts, wedding planners, schools, colleges, community organizers, and local businesses.',
      },
      {
        heading: 'Family-Friendly Presentation',
        detail:
          'Every mascot appearance is designed to be cheerful, energetic, kid-safe, and easy to coordinate alongside your venue schedule.',
      },
    ],
  },
  {
    id: 'event-services',
    tabLabel: 'Event Types',
    title: 'All-Event Mascot Entertainment Services',
    summary:
      'From private family celebrations to public storefront launches, our mascot dance performances adapt naturally to your occasion.',
    points: [
      {
        heading: 'Birthday Parties & Kids Celebrations',
        detail:
          'Mascot entry welcomes, upbeat dance rounds with children, and joyful family photo sessions around the cake table.',
      },
      {
        heading: 'Weddings, Baraat & Sangeet Nights',
        detail:
          'High-energy character appearances for wedding baraat welcomes, sangeet dance circles, and kid-friendly reception entertainment.',
      },
      {
        heading: 'Schools, Festivals, Corporate & Store Openings',
        detail:
          'Campus annual days, society festivals, corporate family days, promotional activations, and storefront grand openings.',
      },
    ],
  },
  {
    id: 'mascot-lineup',
    tabLabel: 'Mascots',
    title: 'Our Animal & Cartoon Mascot Lineup',
    summary:
      'Choose individual mascots or pair characters together to match the energy of your event.',
    points: [
      {
        heading: 'Black Gorilla & Grey Gorilla Mascots',
        detail:
          'Our signature Black Gorilla and Silverback Grey Gorilla mascots bring bold stage presence and crowd-pleasing dance moves for baraats, birthdays, fests, and store launches.',
      },
      {
        heading: 'Playful Panda & Friendly Lion Mascots',
        detail:
          'Kid-favorite animal characters suited for birthday parties, school functions, venue welcomes, and family portraits.',
      },
      {
        heading: 'Cheerful Teddy & Festive Elephant Mascots',
        detail:
          'Warm classic and celebration mascots suited for family receptions, cultural programs, and community festivals.',
      },
    ],
  },
  {
    id: 'booking-contact',
    tabLabel: 'Booking',
    title: 'How to Enquire & Book Your Event',
    summary:
      'Planning a celebration in Kosi Kalan, Mathura, or nearby areas is straightforward through our online Event Enquiry form.',
    points: [
      {
        heading: 'Simple 3-Step Coordination',
        detail:
          'Select your event type and preferred mascot, submit your event date and venue location via the enquiry form, and our team will respond with availability.',
      },
      {
        heading: 'Direct Business Email',
        detail:
          'All online enquiries are delivered directly to works.nirbhay@gmail.com so your celebration details reach our team promptly.',
      },
      {
        heading: 'Service Base',
        detail:
          'Kosi Kalan, Mathura, Uttar Pradesh, India. Phone and WhatsApp lines will be published here once active.',
      },
    ],
  },
];

/**
 * Centralized mascot gallery configuration.
 * Lead trio featured in the Hero moving loop:
 *  01. Black Gorilla (Main Lead)
 *  02. Grey Gorilla (Second Lead)
 *  03. Playful Panda (Third Lead)
 */
export const MASCOT_GALLERY_SLOTS: MascotPreviewSlot[] = [
  {
    id: 'mascot-black-gorilla',
    slotCode: '01',
    name: 'Black Gorilla Mascot',
    characterType: 'Main Signature Mascot',
    idealFor: 'Baraats, Birthdays & Launches',
    accentTone: 'orange',
    illustrationKey: 'black-gorilla',
    imageUrl: undefined,
    webpUrl: undefined,
    imageAlt:
      'Black Gorilla main signature mascot costume character from Nirbhay Masti Events for grand entries and dance shows',
    imageFit: 'auto',
    imagePosition: '50% 20%',
    suggestedAssetPath: '/images/mascots/black-gorilla.png',
    filterTags: ['birthdays', 'weddings', 'schools-public'],
    summary:
      'Our headline Black Gorilla mascot delivers powerhouse dance moves, high-energy crowd interaction, and unforgettable grand entries.',
    suitableEvents: [
      'Weddings & Family Celebrations',
      'Birthday Parties',
      'Grand Openings & Public Events',
    ],
  },
  {
    id: 'mascot-grey-gorilla',
    slotCode: '02',
    name: 'Grey Gorilla Mascot',
    characterType: 'Silverback Mascot',
    idealFor: 'Weddings, Fests & Promotions',
    accentTone: 'cyan',
    illustrationKey: 'grey-gorilla',
    imageUrl: undefined,
    webpUrl: undefined,
    imageAlt:
      'Grey Silverback Gorilla mascot costume character from Nirbhay Masti Events for weddings, campus fests, and store launches',
    imageFit: 'auto',
    imagePosition: '50% 20%',
    suggestedAssetPath: '/images/mascots/grey-gorilla.png',
    filterTags: ['weddings', 'schools-public'],
    summary:
      'Our dynamic Silverback Grey Gorilla pairs effortlessly with Black Gorilla for duo dance battles, stage shows, and crowd cheering.',
    suitableEvents: [
      'Weddings & Family Celebrations',
      'School & College Events',
      'Corporate Events & Promotions',
    ],
  },
  {
    id: 'mascot-playful-panda',
    slotCode: '03',
    name: 'Playful Panda Mascot',
    characterType: 'Animal Mascot',
    idealFor: 'Kids Parties & Schools',
    accentTone: 'purple',
    illustrationKey: 'panda',
    imageUrl: undefined,
    webpUrl: undefined,
    imageAlt:
      'Playful Panda animal mascot costume character from Nirbhay Masti Events for kids parties and school celebrations',
    imageFit: 'auto',
    imagePosition: '50% 20%',
    suggestedAssetPath: '/images/mascots/playful-panda.png',
    filterTags: ['birthdays', 'schools-public'],
    summary:
      'A kid-favorite panda mascot costume that brings warm smiles, high-fives, and playful dance energy to every family celebration.',
    suitableEvents: [
      'Birthday Parties',
      'School & College Events',
      'Festivals & Special Occasions',
    ],
  },
  {
    id: 'mascot-friendly-lion',
    slotCode: '04',
    name: 'Friendly Lion Mascot',
    characterType: 'Animal Mascot',
    idealFor: 'Birthdays & Openings',
    accentTone: 'orange',
    illustrationKey: 'lion',
    imageUrl: undefined,
    webpUrl: undefined,
    imageAlt:
      'Friendly Lion animal mascot costume character from Nirbhay Masti Events for birthday parties and grand openings',
    imageFit: 'auto',
    imagePosition: '50% 20%',
    suggestedAssetPath: '/images/mascots/friendly-lion.png',
    filterTags: ['birthdays', 'schools-public'],
    summary:
      'A bold, welcoming lion mascot character—great for venue entrances, crowd greetings, and celebration photos.',
    suitableEvents: [
      'Birthday Parties',
      'Grand Openings & Public Events',
      'School & College Events',
    ],
  },
  {
    id: 'mascot-cheerful-teddy',
    slotCode: '05',
    name: 'Cheerful Teddy Mascot',
    characterType: 'Classic Character',
    idealFor: 'Weddings & Families',
    accentTone: 'yellow',
    illustrationKey: 'teddy',
    imageUrl: undefined,
    webpUrl: undefined,
    imageAlt:
      'Cheerful Teddy classic mascot costume character from Nirbhay Masti Events for weddings and family celebrations',
    imageFit: 'auto',
    imagePosition: '50% 20%',
    suggestedAssetPath: '/images/mascots/cheerful-teddy.png',
    filterTags: ['birthdays', 'weddings'],
    summary:
      'A lovable teddy bear costume suited for welcoming guests of every age and family reception portraits.',
    suitableEvents: [
      'Weddings & Family Celebrations',
      'Birthday Parties',
      'Festivals & Special Occasions',
    ],
  },
  {
    id: 'mascot-festive-elephant',
    slotCode: '06',
    name: 'Festive Elephant Mascot',
    characterType: 'Celebration Mascot',
    idealFor: 'Baraats & Festivals',
    accentTone: 'purple',
    illustrationKey: 'elephant',
    imageUrl: undefined,
    webpUrl: undefined,
    imageAlt:
      'Festive Elephant celebration mascot costume character from Nirbhay Masti Events for baraat welcomes and cultural festivals',
    imageFit: 'auto',
    imagePosition: '50% 20%',
    suggestedAssetPath: '/images/mascots/festive-elephant.png',
    filterTags: ['weddings', 'schools-public'],
    summary:
      'A joyful festive elephant mascot tailored for baraat welcomes, cultural programs, and community festivals.',
    suitableEvents: [
      'Weddings & Family Celebrations',
      'Festivals & Special Occasions',
      'Grand Openings & Public Events',
    ],
  },
];

export const GALLERY_FILTERS: { key: GalleryFilterKey; label: string }[] = [
  { key: 'all', label: 'All Mascots' },
  { key: 'birthdays', label: 'Birthdays' },
  { key: 'weddings', label: 'Weddings & Festivals' },
  { key: 'schools-public', label: 'Schools & Openings' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-areas',
    question: 'Which areas do you serve?',
    answer:
      'We are based in Kosi Kalan, Mathura (Uttar Pradesh) and serve celebrations in Kosi Kalan, Mathura, and nearby locations. Share your venue in the enquiry form to confirm availability.',
  },
  {
    id: 'faq-safety',
    question: 'Are the mascot performances safe for young children?',
    answer:
      'Yes. Our character performances are family-friendly, gentle with small children, and coordinated cleanly for homes, schools, and banquet venues.',
  },
  {
    id: 'faq-characters',
    question: 'Can I request Black Gorilla, Grey Gorilla, or Panda for my event?',
    answer:
      'Yes. You can choose your preferred mascot—including our signature Gorilla duo or Playful Panda—directly inside the Event Enquiry form.',
  },
  {
    id: 'faq-booking',
    question: 'How early should I send an event enquiry?',
    answer:
      'We recommend enquiring as soon as your event date and venue are finalized—especially for weekends, weddings, and festival seasons.',
  },
];

export const CONTACT_PLACEHOLDERS = {
  location: 'Kosi Kalan, Mathura, Uttar Pradesh, India',
  businessEmail: 'works.nirbhay@gmail.com',
  phonePlaceholder: 'Phone number coming soon',
  emailPlaceholder: 'works.nirbhay@gmail.com',
  whatsappPlaceholder: 'WhatsApp contact coming soon',
};

export const SOCIAL_PLACEHOLDERS = [
  { name: 'Instagram', status: 'Coming soon' },
  { name: 'Facebook', status: 'Coming soon' },
  { name: 'YouTube', status: 'Coming soon' },
];
