/**
 * Bluestone Catering and Bakery Equipments (BSCE)
 * Verified Company, Contact, Client, Review & Gallery Data
 */

export const COMPANY_INFO = {
  name: 'Bluestone Catering and Bakery Equipments',
  shortName: 'BSCE',
  tagline: 'Commercial Kitchen Manufacturer & Authorised Bakery Equipment Dealer',
  founder: 'H. Abbas Ali',
  foundedYear: 2009,
  experienceYears: '15+',
  certifications: ['ISO 9001:2015 Certified'],
  materialGrade: 'AISI SS 304 Food-Grade Stainless Steel',
  logoUrl: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/12/Logo.png',
  footerLogoUrl: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/12/transparency-logo-1.png',

  emails: {
    primary: 'info@bluestonecateringequipments.com',
    support: 'bluestonecatering2016@gmail.com',
  },

  phones: {
    primary: '+91 86085 44302',
    primaryRaw: '+918608544302',
    secondary: '+91 73587 32302',
    secondaryRaw: '+917358732302',
    factory: '+91 86085 44356',
    factoryRaw: '+918608544356',
    madurai: '+91 90259 46312',
    maduraiRaw: '+919025946312',
  },

  whatsapp: {
    number: '+91 73587 32302',
    raw: '+917358732302',
    defaultMessage:
      'Hello Bluestone Catering and Bakery Equipments, I would like to know more about your products and services.',
  },

  branches: [
    {
      id: 'chennai',
      name: 'Chennai Headquarters & Manufacturing Facility',
      type: 'Headquarters & Factory',
      address: 'No. 36, Brahmin Street, Korattur, Chennai – 600 080',
      landmark: 'Near Mariamman Temple',
      phones: ['+91 86085 44302', '+91 86085 44356', '+91 73587 32302'],
      phoneLinks: ['tel:+918608544302', 'tel:+918608544356', 'tel:+917358732302'],
      email: 'info@bluestonecateringequipments.com',
      secondaryEmail: 'bluestonecatering2016@gmail.com',
      hours: 'Mon – Sat: 9:00 AM – 7:30 PM',
    },
    {
      id: 'madurai',
      name: 'Madurai Regional Branch Office',
      type: 'Branch Office & Sales Center',
      address:
        '2A, Kandachanendhal, No. 4, Oomachikulam – Kadachaneanthal Rd, Antheneri Village, Madurai – 625 107',
      landmark: 'Oomachikulam – Kadachaneanthal Road',
      phones: ['+91 90259 46312', '+91 73587 32302', '+91 86085 44302'],
      phoneLinks: ['tel:+919025946312', 'tel:+917358732302', 'tel:+918608544302'],
      email: 'bluestonecatering2016@gmail.com',
      secondaryEmail: 'info@bluestonecateringequipments.com',
      hours: 'Mon – Sat: 9:30 AM – 7:00 PM',
    },
  ],

  // Official social profiles and Google Business listing
  social: {
    googleBusiness:
      'https://www.google.com/maps/search/?api=1&query=Blue+Stone+Catering+Equipments+Korattur+Chennai',
    facebook: 'https://www.facebook.com/share/1SViFy9JKa/',
    instagram: 'https://www.instagram.com/blue_stone2008?dmpr=MWk3dWt4anV2bXlocg==',
    youtube: null,
  },
};

export const VERIFIED_CLIENTS = [
  {
    id: 'fb-cake-house',
    name: 'FB Cake House',
    segment: 'Bakery & Confectionery Chain',
    location: 'Chennai & Regional Outlets',
    equipmentSupplied: 'Curved Glass Pastry Display Counters & SS Prep Tables',
    scope:
      'Retail display showcases and refrigerated cake stations engineered for consistent presentation.',
  },
  {
    id: 'amman-sweets',
    name: 'Amman Sweets and Bakery, Madurai',
    segment: 'Traditional Sweets Mart & Retail Bakery',
    location: 'Madurai, Tamil Nadu',
    equipmentSupplied: 'Sweets Showcases, Warmers & Bakery Preparation Units',
    scope:
      'Custom sweets display counters with illuminated shelving and commercial bakery setup.',
  },
  {
    id: 'theobroma-foods',
    name: 'Theobroma Foods Pvt. Ltd.',
    segment: 'Patisserie & Cafe Chain',
    location: 'Multi-City Outlets',
    equipmentSupplied: 'Custom SS 304 Fabrication & Commercial Refrigeration',
    scope:
      'Food-grade stainless steel workstations and chilled counter installations built to commercial hygiene standards.',
  },
  {
    id: 'nandhini-sweets',
    name: 'Nandhini Sweets',
    segment: 'Traditional & Fine Sweets Mart',
    location: 'South India',
    equipmentSupplied: 'Sweets Display Counters & Milk Boiling Ranges',
    scope:
      'Sanitary SS 304 mithai showcases and heavy-duty commercial boiling range equipment.',
  },
  {
    id: 'coronation-bakery',
    name: 'Coronation Bakery, Sivakasi',
    segment: 'Heritage Bakery & Retail Store',
    location: 'Sivakasi, Tamil Nadu',
    equipmentSupplied: 'Heavy-Duty Mixers & Glass Display Cases',
    scope:
      'Dough mixing machinery, bread slicing units, and front-of-house retail display counters.',
  },
  {
    id: 'ganesh-bakery',
    name: 'Ganesh Bakery, Kovilpatti',
    segment: 'Bakery, Confectionery & Sweets',
    location: 'Kovilpatti, Tamil Nadu',
    equipmentSupplied: 'Commercial Baking Deck Ovens & Planetary Mixers',
    scope:
      'Baking machinery supply, stainless steel preparation tables, and outlet commissioning.',
  },
];

export const VERIFIED_REVIEWS = [
  {
    id: 1,
    author: 'Mahesh super bakery MG',
    source: 'Google',
    rating: 5,
    text: 'Best bakery and sweet counter manufacturer especially cool counter. From the order day to deliver they discuss what all needs of us by owner itself..',
  },
  {
    id: 2,
    author: 'Subhash saini',
    source: 'Google',
    rating: 5,
    text: 'Super work loyalty',
  },
  {
    id: 3,
    author: 'Sp Ajay',
    source: 'Google',
    rating: 5,
    text: 'Good service',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'In-House Sheet Metal Fabrication',
    category: 'Manufacturing',
    image: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/11/About.jpg',
    description:
      'Heavy-gauge stainless steel fabrication at the Bluestone manufacturing facility in Korattur, Chennai.',
  },
  {
    id: 2,
    title: 'Precision Frame & Assembly Line',
    category: 'Manufacturing',
    image: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/11/About2.jpg',
    description:
      'Welding and structural frame assembly for custom commercial kitchen and bakery equipment.',
  },
  {
    id: 3,
    title: 'SS 304 Workstations & Sink Fabrication',
    category: 'Manufacturing',
    image: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/12/gallery-7.jpeg',
    description:
      'Food-grade stainless steel tables and wash sink units finished in our Chennai workshop.',
  },
  {
    id: 4,
    title: 'Commercial Cooking Range Production',
    category: 'Manufacturing',
    image: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/12/gallery-4.jpeg',
    description:
      'Fabrication of heavy-duty gas burner ranges designed for restaurants and commercial kitchens.',
  },
  {
    id: 5,
    title: 'Curved Glass Display Counter Showcase',
    category: 'Product Displays',
    image: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/12/gallery-2.jpeg',
    description:
      'Panoramic toughened glass display counter with interior illumination for bakeries and patisseries.',
  },
  {
    id: 6,
    title: 'Bluestone Bakery Display Counter',
    category: 'Product Displays',
    image: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2026/01/Bluestone-Counter-Display-4.jpg',
    description:
      'Custom-built pastry and cake showcase counter designed for clear visibility and uniform cooling.',
  },
  {
    id: 7,
    title: 'Modular Display Counter Lineup',
    category: 'Product Displays',
    image: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/11/Gallery-2.jpeg',
    description:
      'Completed custom food and bakery display counters prepared for client dispatch.',
  },
  {
    id: 8,
    title: 'Commercial Kitchen Hot Line Setup',
    category: 'Commercial Kitchens',
    image: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/12/gallery-3.jpeg',
    description:
      'Integrated cooking range and stainless steel exhaust hood installation for restaurant service.',
  },
  {
    id: 9,
    title: 'Stainless Steel Commercial Kitchen Fitout',
    category: 'Commercial Kitchens',
    image: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/11/bg.jpg',
    description:
      'Complete stainless steel commercial kitchen fitout with prep tables and storage racks.',
  },
  {
    id: 10,
    title: 'Bulk Canteen Kitchen Workstations',
    category: 'Commercial Kitchens',
    image: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/11/Gallery-1.jpeg',
    description:
      'Installed commercial gas ranges and stainless steel preparation counters for institutional catering.',
  },
  {
    id: 11,
    title: 'Undercounter Chiller Commissioning',
    category: 'Installations',
    image: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/12/gallery-6.jpeg',
    description:
      'On-site installation and testing of stainless steel refrigerated undercounter chillers.',
  },
  {
    id: 12,
    title: 'Sweets & Mithai Counter Installation',
    category: 'Installations',
    image: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/12/gallery-5.jpeg',
    description:
      'Custom L-shaped sweets display counter installed and commissioned on-site.',
  },
  {
    id: 13,
    title: 'Cold Display & Service Line Installation',
    category: 'Installations',
    image: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/11/Gallery-4.jpeg',
    description:
      'Refrigerated showcase line installed for high-volume retail foodservice.',
  },
  {
    id: 14,
    title: 'Flora Bakery Client Counter Project',
    category: 'Customer Projects',
    image: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/11/Flora-ins.jpg',
    description:
      'Custom curved glass bakery showcase installed in an active retail cake and bakery outlet.',
  },
  {
    id: 15,
    title: 'Patisserie & Cafe Outlet Commissioning',
    category: 'Customer Projects',
    image: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/12/gallery-1.jpeg',
    description:
      'Completed front-of-house display showcase and service counter for a boutique bakery.',
  },
  {
    id: 16,
    title: 'Commercial Bakery Equipment Project',
    category: 'Customer Projects',
    image: 'https://www.bluestonecateringequipments.com/wp-content/uploads/2025/11/Gallery-3.jpeg',
    description:
      'Full commercial bakery setup combining supplied baking machinery and custom display units.',
  },
];
