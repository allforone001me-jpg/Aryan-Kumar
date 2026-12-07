import type { DishIconKey } from '../components/Icons';

export const RESTAURANT_INFO = {
  name: 'Demodekho Restaurant',
  shortName: 'Demodekho',
  tagline: 'Delicious Food, Fresh Flavours, Memorable Moments. Falnabigha, Sodhgaya, since 2016.',
  ownerName: 'Laddu Gopal Sinha',
  ownerInitials: 'LG',
  ownerRole: 'Owner, Demodekho Restaurant',
  phoneDisplay: '+91 87892 94985',
  phoneHref: 'tel:+918789294985',
  whatsappDisplay: '+91 87892 94085',
  whatsappBase: 'https://wa.me/918789294085',
  email: 'yadavvik307629@gmail.com',
  instagramHandle: '@demodekho007',
  instagramUrl: 'https://www.instagram.com/demodekho007/',
  address: 'Falnabigha, Sodhgaya, Bihar. Near Hotel Kamal Family',
  hoursDays: 'Monday to Sunday',
  hoursTime: '10:00 AM – 10:00 PM',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Falnabigha%2C%20Sodhgaya%2C%20Bihar%2C%20Near%20Hotel%20Kamal%20Family&output=embed',
};

export function buildWhatsAppUrl(message: string): string {
  return `${RESTAURANT_INFO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Menu', href: '#menu-items' },
  { label: 'About', href: '#about' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Find us', href: '#contact' },
];

export const FOOTER_LINKS = [
  { label: 'Menu', href: '#menu-items', external: false },
  { label: 'About', href: '#about', external: false },
  { label: 'Gallery', href: '#gallery', external: false },
  { label: 'Reviews', href: '#reviews', external: false },
  { label: 'Prices', href: '#pricing', external: false },
  { label: 'Find us', href: '#contact', external: false },
  { label: 'Instagram', href: RESTAURANT_INFO.instagramUrl, external: true },
];

export const HERO_HIGHLIGHTS = [
  'Open 10 AM to 10 PM',
  'Near Hotel Kamal Family',
  'Veg and non-veg options',
];

export const TRUST_STATS = [
  { value: '10', label: 'years serving Falnabigha' },
  { value: '2', label: 'styles of food: fast food and chaat' },
  { value: '8', label: 'favourites on the menu' },
  { value: '12', label: 'hours open, every day' },
];

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  icon: DishIconKey;
  whatsappMessage: string;
  variant: 'featured' | 'soft' | 'default';
  desktopSpan: 'half' | 'third';
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'pepperoni-pizza',
    name: 'Pepperoni Pizza',
    description:
      'Hot, stretchy cheese on a crisp base, topped generously with spicy pepperoni slices. Our most ordered pizza.',
    icon: 'pepperoni-pizza',
    whatsappMessage: 'Hello Demodekho, I want to order Pepperoni Pizza. What is the price and sizes?',
    variant: 'featured',
    desktopSpan: 'half',
  },
  {
    id: 'cheese-pizza',
    name: 'Cheese Pizza',
    description:
      'The classic. Soft base, tangy sauce and a thick layer of melted cheese. Kids and elders both finish the box.',
    icon: 'cheese-pizza',
    whatsappMessage: 'Hello Demodekho, I want to order Cheese Pizza. What is the price and sizes?',
    variant: 'default',
    desktopSpan: 'half',
  },
  {
    id: 'veg-burger',
    name: 'Veg Burger with Fries',
    description:
      'Crisp veg patty, fresh lettuce, tomato and onion in a toasted sesame bun, with a pile of hot French fries.',
    icon: 'veg-burger',
    whatsappMessage: 'Hello Demodekho, I want to order Veg Burger with French Fries.',
    variant: 'default',
    desktopSpan: 'third',
  },
  {
    id: 'dahi-papdi-chaat',
    name: 'Dahi Papdi Chaat',
    description:
      'Crunchy papdi, soft potato and chickpeas, cool dahi, meethi and green chutney, finished with sev.',
    icon: 'dahi-papdi',
    whatsappMessage: 'Hello Demodekho, I want to order Dahi Papdi Chaat.',
    variant: 'soft',
    desktopSpan: 'third',
  },
  {
    id: 'dahi-puri',
    name: 'Dahi Puri',
    description:
      'Crisp puris filled with potato and chana, topped with chilled dahi, chutneys and a sprinkle of pomegranate.',
    icon: 'dahi-puri',
    whatsappMessage: 'Hello Demodekho, I want to order Dahi Puri.',
    variant: 'default',
    desktopSpan: 'third',
  },
  {
    id: 'papdi-chaat',
    name: 'Papdi Chaat',
    description:
      'The street-corner favourite: tangy, sweet and spicy in every bite, served fresh so the papdi stays crunchy.',
    icon: 'papdi-chaat',
    whatsappMessage: 'Hello Demodekho, I want to order Papdi Chaat.',
    variant: 'default',
    desktopSpan: 'third',
  },
  {
    id: 'indian-chaat-platter',
    name: 'Indian Chaat Platter',
    description:
      'A full plate for sharing with a few types of chaat together. Good for family evenings and small groups.',
    icon: 'chaat-platter',
    whatsappMessage: 'Hello Demodekho, I want to order the Indian Chaat Platter.',
    variant: 'soft',
    desktopSpan: 'third',
  },
  {
    id: 'special-chaat',
    name: 'Special Chaat',
    description:
      'Our house special with thick yogurt, three chutneys and a crown of fine sev. Ask for it spicy or mild.',
    icon: 'special-chaat',
    whatsappMessage: 'Hello Demodekho, I want to order the Special Chaat with yogurt, chutneys and sev.',
    variant: 'default',
    desktopSpan: 'third',
  },
];

export const ABOUT_DIFFERENTIATORS = [
  'Chaat and fast food under one roof',
  'Chutneys and dahi prepared fresh each day',
  'Open 10 AM to 10 PM, every day',
  'Order by call or WhatsApp, no app needed',
  'Easy to find, near Hotel Kamal Family',
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  gridClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    src: '/images/dish-1.jpg',
    alt: 'Pepperoni pizza in a box',
    caption: 'Pepperoni pizza',
    gridClass: 'col-span-3 row-span-3 max-[820px]:col-span-4 max-[820px]:row-span-2',
  },
  {
    id: 'g2',
    src: '/images/dish-3.jpg',
    alt: 'Burger with lettuce, tomato and cheese, with French fries',
    caption: 'Burger and fries',
    gridClass: 'col-span-3 row-span-2 max-[820px]:col-span-2 max-[820px]:row-span-2',
  },
  {
    id: 'g3',
    src: '/images/dish-4.jpg',
    alt: 'Chaat served on a black plate',
    caption: 'Special chaat',
    gridClass: 'col-span-3 row-span-1 max-[820px]:col-span-2 max-[820px]:row-span-2',
  },
  {
    id: 'g4',
    src: '/images/dish-5.jpg',
    alt: 'Dahi papdi chaat with sev and chutneys',
    caption: 'Dahi papdi chaat',
    gridClass: 'col-span-2 row-span-2 max-[820px]:col-span-2 max-[820px]:row-span-2',
  },
  {
    id: 'g5',
    src: '/images/dish-2.jpg',
    alt: 'Chaat in a leaf bowl with pomegranate',
    caption: 'Papdi chaat',
    gridClass: 'col-span-2 row-span-2 max-[820px]:col-span-2 max-[820px]:row-span-2',
  },
  {
    id: 'g6',
    src: '/images/dish-6.jpg',
    alt: 'Close view of dahi puri with pomegranate',
    caption: 'Dahi puri',
    gridClass: 'col-span-2 row-span-2 max-[820px]:col-span-2 max-[820px]:row-span-2',
  },
];

export interface ReviewItem {
  id: string;
  text: string;
  author: string;
  location: string;
  highlight?: boolean;
  offsetClass?: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    id: 'r1',
    text: 'Dahi papdi chaat here tastes just like what I ate as a kid. Papdi was crunchy even after they added the dahi. Went with my kids and they also asked for pizza, both finished.',
    author: 'Rakesh K.',
    location: 'Falnabigha',
  },
  {
    id: 'r2',
    text: 'Cheese pizza was hot and actually had cheese on it. Ordered on WhatsApp, got it quick.',
    author: 'Priya S.',
    location: 'Sodhgaya',
    highlight: true,
    offsetClass: 'mt-9 max-[820px]:mt-0',
  },
  {
    id: 'r3',
    text: 'Burger with fries is good for the price and place is clean. Visitors from out of town, found it near Hotel Kamal Family easily.',
    author: 'Amit R.',
    location: 'Bodh Gaya visitor',
    offsetClass: 'mt-3 max-[820px]:mt-0',
  },
];

export const PRICING_ITEMS = [
  'Pepperoni Pizza',
  'Cheese Pizza',
  'Veg Burger with French Fries',
  'Dahi Papdi Chaat',
  'Dahi Puri',
  'Papdi Chaat',
  'Indian Chaat Platter',
  'Special Chaat',
].map((name) => ({
  name,
  href: buildWhatsAppUrl(`Hello Demodekho, please share the price of ${name}.`),
}));
