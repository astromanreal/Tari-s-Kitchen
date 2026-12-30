/**
 * Centralized editable configuration for Tari's Kitchen Restaurant, Goa.
 * Update any value marked "[Placeholder]" below to publish your live details.
 */

export type PageId = 'home' | 'menu' | 'gallery' | 'about' | 'contact';

export type MenuCategory =
  | 'Starters'
  | 'Goan & Indian Mains'
  | 'Seafood'
  | 'Tandoor & Breads'
  | 'Rice & Biryanis'
  | 'Snacks'
  | 'Beverages';

export type GalleryCategory = 'Dining' | 'Dishes' | 'Exterior' | 'Events';

export type ArtMotif = 'pot' | 'fish' | 'flame' | 'bowl' | 'spice' | 'cup' | 'arch' | 'lantern';

export const IMAGES = {
  heroFeast: '/src/assets/images/hero_goan_feast_1798648088825.jpg',
  seafoodPlatter: '/src/assets/images/dish_seafood_platter_1798648088701.jpg',
  tandoorBiryani: '/src/assets/images/dish_tandoor_biryani_1798648090859.jpg',
  diningInterior: '/src/assets/images/dining_veranda_interior_1798648090010.jpg',
  ownerPortrait: '/src/assets/images/owner_portrait_kitchen_1798648089562.jpg',
} as const;

export const RESTAURANT = {
  name: "Tari's Kitchen",
  tagline: 'Warm Goan plates, fresh coastal catch, and slow-simmered family recipes.',
  shortDescription:
    'A welcoming homestyle kitchen in Goa serving traditional curries, rava-fried seafood, clay-oven breads, and fragrant biryanis from morning prep to candlelit dinner.',
  coordinates: {
    lat: 15.3804138,
    lng: 73.8751685,
    label: '15.3804138, 73.8751685',
  },
  // Exact requested extra zoomed-in Satellite View Google Maps embed URL
  mapEmbedUrl:
    'https://maps.google.com/maps?q=15.3804138,73.8751685&t=k&z=20&ie=UTF8&iwloc=&output=embed',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=15.3804138,73.8751685',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=15.3804138,73.8751685',
  // Replace with your direct Google Business Profile review URL once claimed
  writeReviewUrl:
    'https://www.google.com/maps/search/?api=1&query=Tari%27s+Kitchen+15.3804138,73.8751685',

  // Editable placeholders — update before launch
  addressLine1: '[Insert Street Address & Landmark]',
  addressLine2: '[Village / Area], Goa [403XXX], India',
  phoneDisplay: '+91 XXXXX XXXXX',
  phoneHref: 'tel:+91XXXXXXXXXX',
  whatsappNumber: '91XXXXXXXXXX',
  whatsappPrefill: "Hello Tari's Kitchen, I would like to inquire about a table or takeaway order.",
  emailDisplay: '[reservations@tariskitchen-goa.example]',
  hoursSummary: '[Tue–Sun: 12:00 PM – 10:30 PM]',
  hoursDetail: [
    { days: 'Tuesday – Friday', time: '[12:00 PM – 3:30 PM, 6:30 PM – 10:30 PM]' },
    { days: 'Saturday – Sunday', time: '[12:00 PM – 11:00 PM]' },
    { days: 'Monday', time: '[Closed — Update if open daily]' },
  ],
  googleRating: '[4.X]',
  googleReviewCount: '[XXX+ Google Reviews]',
  establishedYear: '[Est. Year]',

  owner: {
    name: '[Owner Name]',
    title: 'Founder & Head Chef',
    photoNote: 'Sample portrait shown — replace with your own kitchen photo.',
    welcomeQuote:
      'In Goa, every good meal begins with the morning market, freshly grated coconut, and patience at the stove. Pull up a chair—our table is yours.',
    storyParagraphs: [
      "[Owner Name] started Tari's Kitchen with a simple wish: to bring the unhurried warmth of a Goan family dining table to every guest—whether you live down the lane or are visiting the coast for the first time.",
      'Every morning begins with hand-picked catch, whole spices toasted slowly before grinding, and dough rested for crisp tandoor breads. Nothing leaves the kitchen rushed.',
      'Replace this section with your family history, favourite childhood dishes, what inspired the name Tari’s Kitchen, and the coastal traditions you keep alive today.',
    ],
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(customMessage || RESTAURANT.whatsappPrefill);
  return `https://wa.me/${RESTAURANT.whatsappNumber}?text=${message}`;
}

export const HIGHLIGHTS = [
  {
    index: '01',
    title: 'Fresh Daily Catch',
    detail: 'Kingfish, prawns, and calamari sourced from local Goan mornings.',
  },
  {
    index: '02',
    title: 'Ground Spice Masalas',
    detail: 'Traditional recheado, xacuti, and coconut curries prepared in-house.',
  },
  {
    index: '03',
    title: 'Clay-Oven Tandoor',
    detail: 'Smoky kebabs, blistered garlic naan, and warm poi alongside every gravy.',
  },
  {
    index: '04',
    title: 'Dine-In & Takeaway',
    detail: 'Family tables, group bookings, and direct WhatsApp meal inquiries.',
  },
] as const;

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: string;
  dietary: 'Veg' | 'Non-Veg' | 'Seafood';
  description: string;
  note?: string;
  featured?: boolean;
  image?: string;
  motif: ArtMotif;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Goan & Indian Mains',
  'Seafood',
  'Tandoor & Breads',
  'Rice & Biryanis',
  'Snacks',
  'Beverages',
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'st-1',
    name: 'Butter Garlic Prawns',
    category: 'Starters',
    price: '₹420*',
    dietary: 'Seafood',
    description: 'Succulent coastal prawns tossed with charred garlic, parsley, and warm spiced butter.',
    featured: true,
    image: IMAGES.seafoodPlatter,
    motif: 'fish',
  },
  {
    id: 'st-2',
    name: 'Crispy Calamari Pepper Fry',
    category: 'Starters',
    price: '₹360*',
    dietary: 'Seafood',
    description: 'Golden squid rings flash-fried with curry leaves, crushed black pepper, and lime.',
    motif: 'fish',
  },
  {
    id: 'st-3',
    name: 'Goan Chilly Chicken',
    category: 'Starters',
    price: '₹320*',
    dietary: 'Non-Veg',
    description: 'Homestyle pan-tossed chicken with green chillies, vinegar tang, and caramelized onions.',
    motif: 'flame',
  },
  {
    id: 'st-4',
    name: 'Mushroom Xacuti Tartlets',
    category: 'Starters',
    price: '₹260*',
    dietary: 'Veg',
    description: 'Button mushrooms folded in roasted coconut xacuti spice inside crisp pastry cups.',
    motif: 'spice',
  },

  // Goan & Indian Mains
  {
    id: 'mn-1',
    name: 'Traditional Goan Fish Curry',
    category: 'Goan & Indian Mains',
    price: '₹390*',
    dietary: 'Seafood',
    description: 'House staple simmered in freshly grated coconut, Kashmiri chilli, turmeric, and kokum.',
    featured: true,
    image: IMAGES.heroFeast,
    motif: 'pot',
  },
  {
    id: 'mn-2',
    name: 'Chicken Xacuti',
    category: 'Goan & Indian Mains',
    price: '₹370*',
    dietary: 'Non-Veg',
    description: 'Slow-cooked chicken in a deeply fragrant roasted coconut, poppy seed, and spice gravy.',
    note: 'House Classic',
    featured: true,
    motif: 'pot',
  },
  {
    id: 'mn-3',
    name: 'Paneer Kolhapuri',
    category: 'Goan & Indian Mains',
    price: '₹310*',
    dietary: 'Veg',
    description: 'Soft cottage cheese simmered in a rich roasted onion, tomato, and toasted spice masala.',
    motif: 'spice',
  },
  {
    id: 'mn-4',
    name: 'Homestyle Dal Tadka',
    category: 'Goan & Indian Mains',
    price: '₹220*',
    dietary: 'Veg',
    description: 'Yellow lentils finished with sizzling ghee, cumin, dried red chilli, and crushed garlic.',
    motif: 'bowl',
  },

  // Seafood
  {
    id: 'sf-1',
    name: 'Kingfish Rava Fry',
    category: 'Seafood',
    price: '₹490*',
    dietary: 'Seafood',
    description: 'Fresh surmai steak coated in tangy red masala and fine semolina, pan-seared crisp.',
    note: 'Seasonal Price',
    featured: true,
    image: IMAGES.seafoodPlatter,
    motif: 'fish',
  },
  {
    id: 'sf-2',
    name: 'Pomfret Recheado',
    category: 'Seafood',
    price: '₹580*',
    dietary: 'Seafood',
    description: 'Whole catch stuffed with fiery house-ground Goan recheado paste and pan-roasted.',
    note: 'Market Catch',
    motif: 'fish',
  },
  {
    id: 'sf-3',
    name: 'Goan Prawn Balchão',
    category: 'Seafood',
    price: '₹450*',
    dietary: 'Seafood',
    description: 'Sweet-sour and spicy pickled prawn curry crafted with aged palm vinegar.',
    motif: 'pot',
  },
  {
    id: 'sf-4',
    name: 'Coastal Crab Masala',
    category: 'Seafood',
    price: '₹620*',
    dietary: 'Seafood',
    description: 'Local crab simmered in bold coastal coconut gravy, served with warm poi.',
    note: 'Ask Availability',
    motif: 'fish',
  },

  // Tandoor & Breads
  {
    id: 'tb-1',
    name: 'Smoky Tandoori Chicken',
    category: 'Tandoor & Breads',
    price: '₹410*',
    dietary: 'Non-Veg',
    description: 'Overnight yogurt and red-spice marinated half chicken roasted over glowing charcoal.',
    featured: true,
    image: IMAGES.tandoorBiryani,
    motif: 'flame',
  },
  {
    id: 'tb-2',
    name: 'Garlic Butter Naan',
    category: 'Tandoor & Breads',
    price: '₹80*',
    dietary: 'Veg',
    description: 'Blistered clay-oven flatbread brushed generously with melted ghee, garlic, and coriander.',
    motif: 'flame',
  },
  {
    id: 'tb-3',
    name: 'Warm Goan Poi Basket',
    category: 'Tandoor & Breads',
    price: '₹70*',
    dietary: 'Veg',
    description: 'Soft whole-wheat local pocket bread, baked fresh to soak up rich coconut curries.',
    motif: 'bowl',
  },
  {
    id: 'tb-4',
    name: 'Paneer Tikka Skewers',
    category: 'Tandoor & Breads',
    price: '₹310*',
    dietary: 'Veg',
    description: 'Char-grilled cottage cheese cubes with bell peppers, shallots, and mint chutney.',
    motif: 'flame',
  },

  // Rice & Biryanis
  {
    id: 'rb-1',
    name: 'Handi Chicken Dum Biryani',
    category: 'Rice & Biryanis',
    price: '₹360*',
    dietary: 'Non-Veg',
    description: 'Long-grain saffron basmati sealed in an earthen pot with tender spiced chicken and mint.',
    featured: true,
    image: IMAGES.tandoorBiryani,
    motif: 'pot',
  },
  {
    id: 'rb-2',
    name: 'Goan Prawn Pulao',
    category: 'Rice & Biryanis',
    price: '₹390*',
    dietary: 'Seafood',
    description: 'Fragrant spiced rice cooked gently with fresh prawns, tomatoes, and toasted cashews.',
    motif: 'bowl',
  },
  {
    id: 'rb-3',
    name: 'Subz Dum Biryani',
    category: 'Rice & Biryanis',
    price: '₹290*',
    dietary: 'Veg',
    description: 'Seasonal vegetables layered with caramelized onions, rose water, and saffron rice.',
    motif: 'pot',
  },
  {
    id: 'rb-4',
    name: 'Steamed Ukde / Jeera Rice',
    category: 'Rice & Biryanis',
    price: '₹150*',
    dietary: 'Veg',
    description: 'Choice of traditional Goan parboiled red rice or aromatic cumin-tempered basmati.',
    motif: 'bowl',
  },

  // Snacks
  {
    id: 'sn-1',
    name: 'Ros Omelette with Poi',
    category: 'Snacks',
    price: '₹180*',
    dietary: 'Non-Veg',
    description: 'Goa’s beloved street classic: fluffy masala omelette drowned in warm spiced chicken gravy.',
    motif: 'bowl',
  },
  {
    id: 'sn-2',
    name: 'Crispy Cutlet Pav',
    category: 'Snacks',
    price: '₹160*',
    dietary: 'Non-Veg',
    description: 'Lightly spiced rava-crusted cutlet tucked in toasted local pav with tangy slaw.',
    motif: 'spice',
  },
  {
    id: 'sn-3',
    name: 'Onion & Chilli Bhajiya',
    category: 'Snacks',
    price: '₹140*',
    dietary: 'Veg',
    description: 'Crisp chickpea-battered fritters paired with green coriander chutney for tea time.',
    motif: 'spice',
  },
  {
    id: 'sn-4',
    name: 'Masala Fries',
    category: 'Snacks',
    price: '₹150*',
    dietary: 'Veg',
    description: 'Golden potato fries dusted with house coastal chaat spice and served hot.',
    motif: 'bowl',
  },

  // Beverages
  {
    id: 'bv-1',
    name: 'Chilled Sol Kadhi',
    category: 'Beverages',
    price: '₹110*',
    dietary: 'Veg',
    description: 'Refreshing coastal digestive blended from tart kokum, coconut milk, garlic, and coriander.',
    note: 'House Favourite',
    motif: 'cup',
  },
  {
    id: 'bv-2',
    name: 'Fresh Lime Soda',
    category: 'Beverages',
    price: '₹90*',
    dietary: 'Veg',
    description: 'Hand-squeezed local lime served sweet, salted, or mixed over crushed ice.',
    motif: 'cup',
  },
  {
    id: 'bv-3',
    name: 'Kokum Cooler',
    category: 'Beverages',
    price: '₹100*',
    dietary: 'Veg',
    description: 'Bright ruby-red coastal refresher steeped with roasted cumin and sea salt.',
    motif: 'cup',
  },
  {
    id: 'bv-4',
    name: 'Spiced Masala Chai',
    category: 'Beverages',
    price: '₹60*',
    dietary: 'Veg',
    description: 'Slow-brewed Assam tea simmered with crushed cardamom, fresh ginger, and warm milk.',
    motif: 'cup',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  image?: string;
  motif?: ArtMotif;
  aspect?: 'wide' | 'standard' | 'tall';
}

export const GALLERY_CATEGORIES: GalleryCategory[] = ['Dining', 'Dishes', 'Exterior', 'Events'];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Sunday Coastal Table',
    category: 'Dishes',
    caption: 'Terracotta clay-pot Goan fish curry, rava-fried kingfish, warm poi, and chilled sol kadhi.',
    image: IMAGES.heroFeast,
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'The Sunlit Veranda',
    category: 'Dining',
    caption: 'Handmade terracotta floor tiles, teak tables, and open coastal light at Tari’s Kitchen.',
    image: IMAGES.diningInterior,
    aspect: 'standard',
  },
  {
    id: 'gal-3',
    title: 'Seafood Tasting Plate',
    category: 'Dishes',
    caption: 'Crispy semolina kingfish, butter garlic prawns, and masala calamari served with lime.',
    image: IMAGES.seafoodPlatter,
    aspect: 'standard',
  },
  {
    id: 'gal-4',
    title: 'Handi Biryani & Tandoor',
    category: 'Dishes',
    caption: 'Saffron-streaked earthen pot biryani paired with blistered garlic naan and smoky skewers.',
    image: IMAGES.tandoorBiryani,
    aspect: 'standard',
  },
  {
    id: 'gal-5',
    title: 'From Our Kitchen Hearth',
    category: 'Events',
    caption: 'Meet [Owner Name] preparing daily spice pastes and family-style spreads for guests.',
    image: IMAGES.ownerPortrait,
    aspect: 'standard',
  },
  {
    id: 'gal-6',
    title: 'Veranda Exterior View Slot',
    category: 'Exterior',
    caption: 'Replace with your own photo of the Tari’s Kitchen entrance, lane signage, and evening lights.',
    motif: 'arch',
    aspect: 'standard',
  },
  {
    id: 'gal-7',
    title: 'Evening Lantern Dining',
    category: 'Events',
    caption: 'Replace with photos of birthday dinners, family gatherings, and live acoustic evenings.',
    motif: 'lantern',
    aspect: 'standard',
  },
  {
    id: 'gal-8',
    title: 'Courtyard & Parking Entry',
    category: 'Exterior',
    caption: 'Replace with a street-level photo showing the parking spot and landmark near 15.3804138, 73.8751685.',
    motif: 'arch',
    aspect: 'standard',
  },
];

export interface ReviewItem {
  id: string;
  author: string;
  origin: string;
  rating: number;
  visitType: string;
  quote: string;
  dateLabel: string;
}

export const SAMPLE_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Sample Guest — Ananya D.',
    origin: 'Mumbai, IN',
    rating: 5,
    visitType: 'Family Dinner',
    quote:
      'Felt like eating at a friend’s home in Goa. The fish curry had real balance and the rava-fried kingfish stayed crisp down to the last bite.',
    dateLabel: 'Sample review · Replace from Google Maps',
  },
  {
    id: 'rev-2',
    author: 'Sample Guest — Rohan K.',
    origin: 'Bengaluru, IN',
    rating: 5,
    visitType: 'Seafood Lunch',
    quote:
      'Easy to reach off the main road with warm service from the kitchen team. Butter garlic prawns and chilled sol kadhi are a must-order.',
    dateLabel: 'Sample review · Replace from Google Maps',
  },
  {
    id: 'rev-3',
    author: 'Sample Guest — Maria & David S.',
    origin: 'Panaji, Goa',
    rating: 5,
    visitType: 'Weekend Takeaway',
    quote:
      'Generous portions, honest spice levels, and fresh poi every time. We ordered the chicken biryani and xacuti for a family gathering and everyone loved it.',
    dateLabel: 'Sample review · Replace from Google Maps',
  },
  {
    id: 'rev-4',
    author: 'Sample Guest — Vikram N.',
    origin: 'Pune, IN',
    rating: 5,
    visitType: 'Evening Snacks',
    quote:
      'Stopped in for ros omelette and masala chai after a drive. Peaceful setting, spotless dining room, and genuinely friendly hospitality.',
    dateLabel: 'Sample review · Replace from Google Maps',
  },
];

export const STORY_PILLARS = [
  {
    title: 'Honest Ingredients',
    description:
      'Fresh coconut, local kokum, whole roasted spices, and daily coastal produce prepared from scratch every morning.',
  },
  {
    title: 'Slow Family Craft',
    description:
      'Curries are simmered steadily in small batches so aromatics settle deeply before reaching your table.',
  },
  {
    title: 'Unhurried Hospitality',
    description:
      'Whether you arrive for a quick ros omelette or a long Sunday seafood feast, you are welcomed like a neighbour.',
  },
] as const;
