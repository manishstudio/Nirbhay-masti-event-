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
  imageUrl?: string;
  imageAlt?: string;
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
  /** Primary 3D character render path used on the Hero stage. */
  imageUrl?: string;
  /** Optional WebP image path for progressive <picture> delivery alongside imageUrl. */
  webpUrl?: string;
  /** Live event dancing photograph path used in the Mascot Gallery & preview modal. */
  galleryImageUrl?: string;
  /** Descriptive accessible alt text for the live event dancing photograph. */
  galleryImageAlt?: string;
  /** Descriptive accessible alt text used when the 3D character render is displayed. */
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
  logoUrl: '/assets/logo-sm.webp',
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
    imageUrl: '/src/assets/images/service_birthday_party_venue_1797265979072.webp',
    imageAlt:
      'Joyful Indian kids birthday party celebration around a decorated tiered cake with sparklers, balloons, and smiling family guests',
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
    imageUrl: '/src/assets/images/service_wedding_baraat_celebration_1797265980189.webp',
    imageAlt:
      'Grand Indian wedding baraat and sangeet evening celebration with marigold florals, glowing fairy lights, and joyful dancing guests',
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
    imageUrl: '/src/assets/images/service_school_annual_day_1797265981250.webp',
    imageAlt:
      'Colorful Indian school annual day cultural stage celebration with students performing dance and cheering teachers and classmates',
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
    imageUrl: '/src/assets/images/service_festival_community_mela_1797265978875.webp',
    imageAlt:
      'Vibrant evening Indian community festival and neighborhood mela glowing with string lights, lanterns, decorated stalls, and smiling families',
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
    imageUrl: '/src/assets/images/service_corporate_event_activation_1797265980252.webp',
    imageAlt:
      'Polished outdoor corporate family day and promotional event lawn at dusk with an illuminated stage and smiling attendees',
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
    imageUrl: '/src/assets/images/service_grand_store_opening_1797265981778.webp',
    imageAlt:
      'Festive Indian showroom grand opening ribbon-cutting ceremony with a balloon and marigold arch, red carpet, and cheering crowd',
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
    name: 'Black Gorilla — Solo Stage',
    characterType: 'Main Signature Mascot',
    idealFor: 'Stage Shows & Launches',
    accentTone: 'orange',
    illustrationKey: 'black-gorilla',
    imageUrl: '/src/assets/images/black_gorilla_3d_mascot_1797264712557.webp',
    webpUrl: undefined,
    galleryImageUrl: '/src/assets/images/event_corporate_solo_gorilla_1797265530874.webp',
    galleryImageAlt:
      'Black Gorilla mascot performing a solo spotlight dance on stage with guests watching at a celebration',
    imageAlt:
      'Realistic 3D Black Gorilla main signature mascot character from Nirbhay Masti Events for grand entries and dance shows',
    imageFit: 'cover',
    imagePosition: '50% 42%',
    suggestedAssetPath: '/images/mascots/black-gorilla.png',
    filterTags: ['birthdays', 'weddings', 'schools-public'],
    summary:
      'Our headline Black Gorilla mascot delivers powerhouse solo stage dance moves, high-energy crowd interaction, and grand entries.',
    suitableEvents: [
      'Corporate Events & Promotions',
      'Weddings & Family Celebrations',
      'Grand Openings & Public Events',
    ],
  },
  {
    id: 'mascot-grey-gorilla',
    slotCode: '02',
    name: 'Grey Gorilla — Grand Opening',
    characterType: 'Silverback Mascot',
    idealFor: 'Store Launches & Public Events',
    accentTone: 'cyan',
    illustrationKey: 'grey-gorilla',
    imageUrl: '/src/assets/images/grey_gorilla_3d_mascot_1797264712268.webp',
    webpUrl: undefined,
    galleryImageUrl: '/src/assets/images/event_opening_grey_gorilla_1797265532876.webp',
    galleryImageAlt:
      'Silverback Grey Gorilla mascot dancing solo and greeting families outside a grand opening storefront',
    imageAlt:
      'Realistic 3D Silverback Grey Gorilla mascot character from Nirbhay Masti Events for weddings, campus fests, and store launches',
    imageFit: 'cover',
    imagePosition: '50% 42%',
    suggestedAssetPath: '/images/mascots/grey-gorilla.png',
    filterTags: ['weddings', 'schools-public'],
    summary:
      'Our dynamic Silverback Grey Gorilla energizes storefront launches, ribbon-cuttings, and public crowds with playful solo dances.',
    suitableEvents: [
      'Grand Openings & Public Events',
      'Corporate Events & Promotions',
      'Weddings & Family Celebrations',
    ],
  },
  {
    id: 'mascot-playful-panda',
    slotCode: '03',
    name: 'Playful Panda — Birthday Dance',
    characterType: 'Kids Favorite Mascot',
    idealFor: 'Birthdays & Family Parties',
    accentTone: 'purple',
    illustrationKey: 'panda',
    imageUrl: '/src/assets/images/playful_panda_3d_mascot_1797264714510.webp',
    webpUrl: undefined,
    galleryImageUrl: '/src/assets/images/event_birthday_panda_dance_1797265527563.webp',
    galleryImageAlt:
      'Playful Panda mascot dancing joyfully with children and parents at a decorated Indian birthday party',
    imageAlt:
      'Realistic 3D Playful Panda mascot character from Nirbhay Masti Events for kids parties and school celebrations',
    imageFit: 'cover',
    imagePosition: '50% 42%',
    suggestedAssetPath: '/images/mascots/playful-panda.png',
    filterTags: ['birthdays', 'schools-public'],
    summary:
      'A kid-favorite Panda mascot that dances with children around the cake table and brings warm smiles to every family party.',
    suitableEvents: [
      'Birthday Parties',
      'School & College Events',
      'Festivals & Special Occasions',
    ],
  },
  {
    id: 'mascot-gorilla-baraat',
    slotCode: '04',
    name: 'Black & Grey Gorilla — Baraat',
    characterType: 'Duo Crowd Dance',
    idealFor: 'Weddings & Sangeet Nights',
    accentTone: 'orange',
    illustrationKey: 'lion',
    imageUrl: '/src/assets/images/friendly_lion_3d_mascot_1797264712901.webp',
    webpUrl: undefined,
    galleryImageUrl: '/src/assets/images/event_wedding_gorilla_baraat_1797265527641.webp',
    galleryImageAlt:
      'Black Gorilla and Grey Gorilla mascots dancing together amidst cheering guests at an Indian wedding sangeet',
    imageAlt:
      'Black Gorilla and Grey Gorilla duo mascot performance for Indian wedding baraat and sangeet celebrations',
    imageFit: 'cover',
    imagePosition: '50% 42%',
    suggestedAssetPath: '/images/mascots/gorilla-duo-wedding.jpg',
    filterTags: ['weddings'],
    summary:
      'Black Gorilla and Silverback Grey Gorilla team up in the center of your baraat and sangeet floor to get every guest dancing.',
    suitableEvents: [
      'Weddings & Family Celebrations',
      'Festivals & Special Occasions',
      'Birthday Parties',
    ],
  },
  {
    id: 'mascot-school-duo',
    slotCode: '05',
    name: 'Gorilla & Panda — School Stage',
    characterType: 'Campus Stage Show',
    idealFor: 'Annual Days & College Fests',
    accentTone: 'yellow',
    illustrationKey: 'teddy',
    imageUrl: '/src/assets/images/cheerful_teddy_3d_mascot_1797264714125.webp',
    webpUrl: undefined,
    galleryImageUrl: '/src/assets/images/event_school_mascot_stage_1797265528349.webp',
    galleryImageAlt:
      'Black Gorilla and Playful Panda mascots dancing together on a decorated Indian school annual day stage',
    imageAlt:
      'Black Gorilla and Playful Panda stage dance act for school annual functions and college fests',
    imageFit: 'cover',
    imagePosition: '50% 42%',
    suggestedAssetPath: '/images/mascots/school-stage-duo.jpg',
    filterTags: ['birthdays', 'schools-public'],
    summary:
      'Kid-safe, upbeat synchronized dance acts by Black Gorilla and Playful Panda that keep students and teachers cheering.',
    suitableEvents: [
      'School & College Events',
      'Birthday Parties',
      'Festivals & Special Occasions',
    ],
  },
  {
    id: 'mascot-festival-trio',
    slotCode: '06',
    name: 'Gorilla & Panda Trio — Festival',
    characterType: 'All-Star Crowd Dance',
    idealFor: 'Festivals & Grand Celebrations',
    accentTone: 'purple',
    illustrationKey: 'elephant',
    imageUrl: '/src/assets/images/festive_elephant_3d_mascot_1797264717858.webp',
    webpUrl: undefined,
    galleryImageUrl: '/src/assets/images/event_festival_trio_dance_1797265531525.webp',
    galleryImageAlt:
      'Black Gorilla, Grey Gorilla, and Playful Panda mascots dancing together with Indian families and children at an evening festival',
    imageAlt:
      'Black Gorilla, Grey Gorilla, and Playful Panda trio mascot dance celebration at a community festival',
    imageFit: 'cover',
    imagePosition: '50% 42%',
    suggestedAssetPath: '/images/mascots/festival-trio.jpg',
    filterTags: ['birthdays', 'weddings', 'schools-public'],
    summary:
      'All three stars—Black Gorilla, Grey Gorilla, and Playful Panda—dancing together with families and kids for maximum festive energy.',
    suitableEvents: [
      'Festivals & Special Occasions',
      'Weddings & Family Celebrations',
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
