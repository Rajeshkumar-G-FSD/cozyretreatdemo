import { Service, Project, Testimonial, ProcessStep, StyleQuizQuestion, StyleResult, JournalArticle, FacilityCategory, RoomCategory, FAQItem } from '../types';

export const HERO_IMAGE = '/images/ooty_cozy_retreat_villa_view.png';

// Core facts about the property — used across the About & FAQ sections
export const PROPERTY_INFO = {
  established: '2023',
  landmark: 'Selas Road, Palada, Ketti',
  phone: '+91 81231 66528',
  paymentMethods: ['Cash', 'UPI'],
};

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'deluxe',
    name: 'Deluxe Rooms',
    description: 'Spacious and elegantly furnished — ideal for solo travelers and couples.',
    iconName: 'deluxe',
  },
  {
    id: 'executive',
    name: 'Executive Suites',
    description: 'A private work area and thoughtful extras, suited to business travelers.',
    iconName: 'executive',
  },
  {
    id: 'family',
    name: 'Family Suites',
    description: 'Interconnected rooms with ample space and kid-friendly amenities.',
    iconName: 'family',
  },
  {
    id: 'villas',
    name: 'Luxury Villas',
    description: 'Garden views and exclusive extras, for the ultimate indulgence.',
    iconName: 'villa',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'checkin-checkout',
    question: 'What are the check-in and check-out times?',
    answer: 'Check-in is at 2:00 PM and check-out is at 11:00 AM.',
  },
  {
    id: 'landmark',
    question: 'What is the nearest landmark to Cozy Retreat?',
    answer: 'Cozy Retreat sits near Selas Road in Palada, Ketti, Udagamandalam (Ooty).',
  },
  {
    id: 'amenities',
    question: 'What amenities are offered?',
    answer: 'Guests have access to amenities such as WiFi, Meals Available, Kids Toys, and Group Friendly spaces — see the Facilities section above for the full list included with every room.',
  },
  {
    id: 'services',
    question: 'What services are available?',
    answer: 'Cozy Retreat offers services including Wake-Up Calls, Safari Assistance, Caretaker support, Laundry Service, and Daily Housekeeping.',
  },
  {
    id: 'payment',
    question: 'What forms of payment does the property accept?',
    answer: 'We accept Cash and UPI.',
  },
  {
    id: 'booking-amendment',
    question: 'Can I amend my booking?',
    answer: 'If you have already booked a stay, please get in touch with us directly so we can check whether an amendment is possible.',
  },
  {
    id: 'transfers',
    question: 'What transfer facilities are offered?',
    answer: 'We offer Airport Transfer, Railway Station Transfer, Bus Station Transfers, and general pickup & drop assistance.',
  },
  {
    id: 'room-service',
    question: 'Can I request room service?',
    answer: 'Yes — Cozy Retreat offers room service throughout your stay.',
  },
  {
    id: 'dine-in',
    question: 'Is there a dine-in area?',
    answer: 'Yes, Cozy Retreat has a dedicated dining area where guests can enjoy their meals.',
  },
  {
    id: 'families',
    question: 'Is Cozy Retreat suitable for families?',
    answer: 'Yes — with family suites, kid-friendly amenities, and a safe, comfortable environment, Cozy Retreat is well suited to family stays.',
  },
  {
    id: 'documents',
    question: 'Do I need to bring any documents at check-in?',
    answer: 'Yes, please bring a valid copy of your ID proof at check-in — this keeps a record and helps us keep the property safe for all guests.',
  },
  {
    id: 'hygiene',
    question: 'How does Cozy Retreat ensure cleanliness and hygiene?',
    answer: 'Cleanliness is a top priority — we maintain rigorous cleaning protocols across guest rooms, common areas, and dining spaces to keep every stay safe and comfortable.',
  },
  {
    id: 'contact',
    question: 'How can I contact Cozy Retreat?',
    answer: `You can reach us at ${PROPERTY_INFO.phone} for bookings and enquiries.`,
  },
];

// Common facilities & amenities available across every room at the Ooty retreat villa
export const FACILITY_CATEGORIES: FacilityCategory[] = [
  {
    id: 'facilities',
    label: 'Facilities',
    iconName: 'facilities',
    items: [
      'Open Terrace',
      'Room Heater Available',
      'Shower Facility',
      'Travel Assistance',
      'Garden',
      'Kitchen',
      'Parking Available',
      'No Smoking Room',
      'Separate Kitchen For Veg And Non Veg',
      'In Room Dining',
      'Private Dining Area',
    ],
  },
  {
    id: 'hotel-view',
    label: 'Hotel View',
    iconName: 'view',
    items: ['Garden View'],
  },
  {
    id: 'pets-essentials',
    label: 'Pets Essentials',
    iconName: 'pets',
    items: ['Pets Not Allowed'],
  },
  {
    id: 'timing',
    label: 'Timing',
    iconName: 'timing',
    items: ['Check In - 02:00 PM', 'Check Out - 11:00 AM'],
  },
  {
    id: 'amenities',
    label: 'Amenities',
    iconName: 'amenities',
    items: [
      'Fan', 'Kids Toys', 'Group Friendly', "Kid's Friendly", 'WiFi', 'Meals Available',
      'Electric Kettle Available', 'Hair Dryer Available', 'Housekeeping', 'Induction Available',
      'Accept Donations', 'Microwave Available', 'Wardrobe', 'Clothes Rack',
      'Cutlery/Crockery Available', 'Dish Washer Available', 'Drying Rack For Clothing',
      'Geyser Available', 'Hot/Cold Water', 'Towels', 'Umbrella', 'RO Available', 'Refrigerator',
      'Games', 'Stove Available', 'TV', 'Internet Access', 'DTH Available',
      'Bathing Towels Available', 'Bonfire Pit', 'Books', 'Cooking Utensils', 'Couch', 'Cushions',
      'Dining Table', 'Dishes And Silverware', 'Dustbins', 'Electrical Sockets',
      'Express Check-In/Check-Out', 'Extra Bed On Request', 'Extra Mattress On Request',
      'Family Rooms', 'Barbecue Grills', 'Free Toiletries', 'Group Activities Area', 'Hall',
      'Hot Water', 'Iron/Ironing Board', 'Laptop Friendly', 'Multilingual Staff',
      'Outdoor Furniture', 'Outdoor Sports', 'Pillows', 'Private Bathroom', 'Reading Lamp',
      'Sanitary Bin', 'Sofa', 'Speakers', 'Toiletries', 'Shower', 'Fire-Extinguisher Available',
      'Dining Area', 'Outdoor Games',
    ],
  },
  {
    id: 'services',
    label: 'Services',
    iconName: 'services',
    items: [
      'Wake-Up Calls', 'Safari Assistance', 'Caretaker', 'Dispensers For Disinfectants',
      'Torch Available', 'Internet LAN', 'Socket Near Bed', 'Tour Assistance', 'Room Service',
      'Extra Long Beds (> 6.5 Ft)', 'Laundry Service', 'Stay Supervisor Present',
      'Free Water Refill', 'Daily Housekeeping',
    ],
  },
  {
    id: 'seating',
    label: 'Common Seating Area',
    iconName: 'seating',
    items: ['Lounge', 'Lawn', 'Sitout Area', 'Terrace'],
  },
  {
    id: 'transfers',
    label: 'Transfers',
    iconName: 'transfers',
    items: ['Airport Transfer', 'Bus Station Transfers', 'Pickup And Drop Facility', 'Railway Station Transfer'],
  },
];

export const SERVICES: Service[] = [
  {
    id: 'full-service',
    title: 'Full-Service Interior Design',
    description: 'From concept to completion, we handle every detail with care.',
    iconName: 'sparkles',
    image: '/images/ooty_cozy_retreat_villa_view.png',
    detailedScope: [
      'Comprehensive architectural space planning & layout optimization',
      'Custom furniture, millwork, & textile selection',
      '3D photo-realistic spatial renderings & material boards',
      'Full procurement, trade logistics, contractor coordination',
      'On-site installation, artwork placement & white-glove styling'
    ],
    deliverables: [
      'Architectural Layout Plans',
      '3D Photorealistic Visualizations',
      'Itemized Finish & Spec Schedule',
      'White-Glove Turnkey Installation'
    ],
    investmentRange: '$12,000 – $45,000+ per project scope',
    turnaroundTime: '8 – 16 Weeks'
  },
  {
    id: 'kitchen-bath',
    title: 'Kitchen & Bath Design',
    description: 'Beautiful, functional spaces designed for everyday rituals.',
    iconName: 'archive',
    image: '/images/ooty_cozy_retreat_kitchen.png',
    detailedScope: [
      'Custom cabinetry, millwork, and island spatial geometry',
      'Organic stone countertop, plaster, and handcrafted tile curation',
      'Ergonomic workflow planning for cooking, wellness, and bathing',
      'Lighting design: ambient sconces, architectural recessed, pendant focal points',
      'Contractor construction documentation & site oversight'
    ],
    deliverables: [
      'Cabinetry & Millwork Elevations',
      'Plumbing & Hardware Schedules',
      'Tile & Stone Layout Specs',
      'On-Site Construction Visits'
    ],
    investmentRange: '$8,500 – $24,000 per room',
    turnaroundTime: '6 – 10 Weeks'
  },
  {
    id: 'styling-decor',
    title: 'Styling & Decor',
    description: 'Curated pieces and finishing touches that bring your home to life.',
    iconName: 'sliders',
    image: '/images/ooty_cozy_retreat_family_sitting_room.png',
    detailedScope: [
      'Art curation & organic vintage vessel sourcing',
      'Textile layering: Belgian linen, raw wool, silk & jute accents',
      'Lighting refresh & architectural table lamps',
      'Sensory enhancements: botanical arrangements & tactile ceramic decor',
      'In-person one-day styling transformation'
    ],
    deliverables: [
      'Curated Decor Shopping Deck',
      'Art & Mirror Placement Plan',
      'In-Home Day-of Styling'
    ],
    investmentRange: '$4,500 – $12,000 per room',
    turnaroundTime: '3 – 6 Weeks'
  },
  {
    id: 'edesign',
    title: 'E-Design',
    description: 'Virtual design services, anywhere you are.',
    iconName: 'monitor',
    image: '/images/ooty_cozy_retreat_double_room.png',
    detailedScope: [
      'Virtual consultation & lifestyle review',
      'Custom moodboard & spatial floorplan layout',
      'Click-to-buy direct shopping list with discount access',
      'Fabric & finish physical swatch sample box sent to your door',
      'Designer follow-up call & DIY installation guide'
    ],
    deliverables: [
      'Custom Room Layout & Moodboard',
      'Interactive Clickable Shopping List',
      'Sample Swatch Box by Mail',
      'Step-by-step DIY Styling Guide'
    ],
    investmentRange: '$2,200 – $4,800 per room',
    turnaroundTime: '2 – 4 Weeks'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'sagewood',
    title: 'Sagewood Residence',
    location: 'Austin, Texas',
    category: 'Living',
    cornerClass: 'rounded-t-[40px] rounded-bl-[40px]',
    image: '/images/ooty_cozy_retreat_nature_view.png',
    description: 'A light-filled sanctuary combining whitewashed oak, lime plaster walls, and custom curved boucle seating designed to foster quiet reflection.',
    scope: 'Full Living & Dining Room Renovation',
    timeline: '12 Weeks',
    sqft: '2,800 sq ft',
    materialPalette: ['Limewash Plaster', 'White Oak', 'Organic Bouclé', 'Travertine', 'Raw Linen'],
    clientQuote: 'Marisa transformed our living space into an oasis of calm that immediately grounds us after a long day.',
    gallery: [
      '/images/ooty_cozy_retreat_nature_view.png',
      '/images/ooty_cozy_retreat_balconyview.png'
    ]
  },
  {
    id: 'mossy-glen',
    title: 'Mossy Glen Kitchen',
    location: 'Seattle, Washington',
    category: 'Kitchen',
    cornerClass: 'rounded-[40px]',
    image: '/images/ooty_cozy_retreat_family_bedview.png',
    description: 'An earthy culinary kitchen embracing moss green custom cabinetry, unlacquered brass hardware, and reclaimed cedar ceiling beams.',
    scope: 'Complete Kitchen Remodel & Pantry',
    timeline: '10 Weeks',
    sqft: '650 sq ft',
    materialPalette: ['Moss Green Cabinetry', 'Unlacquered Brass', 'Reclaimed Cedar', 'Soapstone Countertops', 'Handmade Zellige Tile'],
    clientQuote: 'Cooking in this kitchen is now our favorite daily ritual. The harmony of textures feels effortless.',
    gallery: [
      '/images/ooty_cozy_retreat_kitchen.png',
      '/images/ooty_cozy_retreat_family_diningarea.png'
    ]
  },
  {
    id: 'sunset-cliffs',
    title: 'Sunset Cliffs Home',
    location: 'San Diego, California',
    category: 'Full Residence',
    cornerClass: 'rounded-[40px]',
    image: '/images/ooty_cozy_retreat_sunsetview.png',
    description: 'Coastal Mediterranean organic architecture featuring arched doorways, terra cotta floor tiles, and open indoor-outdoor flow toward ocean views.',
    scope: 'Whole Home Interior Design & Furnishings',
    timeline: '18 Weeks',
    sqft: '3,600 sq ft',
    materialPalette: ['Terra Cotta Tile', 'Tadelakt Plaster', 'Rattan', 'Aged Oak', 'Bronze Accent Fixtures'],
    clientQuote: 'The seamless flow between indoors and outdoors embodies true California coastal luxury.',
    gallery: [
      '/images/ooty_cozy_retreat_sunsetview.png',
      '/images/ooty_cozy_retreat_naturalview.png'
    ]
  },
  {
    id: 'caldera-bath',
    title: 'Caldera Bathroom',
    location: 'Portland, Oregon',
    category: 'Bath',
    cornerClass: 'rounded-t-[40px] rounded-br-[40px]',
    image: '/images/ooty_cozy_retreat_sideview.png',
    description: 'A spa-like primary bathroom retreat built with monolithic stone soaking tub, warm cedar slat walls, and soft integrated ambient niche lighting.',
    scope: 'Primary Suite Bath Transformation',
    timeline: '8 Weeks',
    sqft: '420 sq ft',
    materialPalette: ['Volcanic Stone', 'Cedar Slats', 'Matte Plaster', 'Brushed Copper', 'Frosted Fluted Glass'],
    clientQuote: 'Stepping into this bathroom feels like entering a world-class wellness spa in our own home.',
    gallery: [
      '/images/ooty_cozy_retreat_sideview.png',
      '/images/ooty_cozy_retreat_family_bed.png'
    ]
  },
  {
    id: 'willow-creek',
    title: 'Willow Creek Retreat',
    location: 'Napa Valley, California',
    category: 'Retreat',
    cornerClass: 'rounded-[40px]',
    image: '/images/ooty_cozy_retreat_villa_teraceview.png',
    description: 'A peaceful vineyard retreat featuring layered earth tones, exposed oak beams, hand-woven linens, and soft morning natural light.',
    scope: 'Primary Guest Suite & Sitting Room',
    timeline: '9 Weeks',
    sqft: '1,200 sq ft',
    materialPalette: ['Raw Silk', 'Natural Clay', 'Brushed Brass', 'Woven Seagrass', 'Aged Walnut'],
    clientQuote: 'Cozy Retreat brought a quiet luxury to our Napa estate that our guests rave about.',
    gallery: [
      '/images/ooty_cozy_retreat_villa_teraceview.png',
      '/images/ooty_cozy_retreat_balconyview.png'
    ]
  }
];

export const FOUNDER_DATA = {
  name: 'Marisa',
  title: 'Founder & Principal Designer',
  quote: 'Designing with intention. Rooted in nature.',
  bioParagraph1: "Hi, I'm Marisa. Cozy Retreat was born from my love of natural materials, mindful living, and the belief that our homes should support our well-being.",
  bioParagraph2: 'Every project is a collaboration. I take the time to understand your story, your needs, and your lifestyle to create spaces that are as beautiful as they are meaningful.',
  imageMain: '/images/ooty_cozy_retreat_family_hallview.png',
  imageDetail: '/images/ooty_cozy_retreat_balconyview.png',
  ethosPoints: [
    'Bio-centric space design honoring circadian rhythms & natural light',
    'Sustainable, non-toxic, plastic-free material sourcing',
    'Artisanal collaboration with local ceramicists & woodworkers',
    'Tactile layering for emotional comfort & stress reduction'
  ]
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 1,
    title: 'Discover',
    shortDesc: 'We get to know you, your vision, and your space.',
    fullDesc: 'We begin with an in-depth creative discovery call and on-site walk-through. We explore your lifestyle rituals, aesthetic aspirations, function requirements, and budget framework.',
    deliverables: ['Lifestyle & Function Questionnaire', 'Design Direction Moodboard', 'Scope & Budget Proposal'],
    duration: '1 – 2 Weeks',
    iconName: 'eye'
  },
  {
    number: 2,
    title: 'Design',
    shortDesc: 'We create a tailored design that reflects your lifestyle.',
    fullDesc: 'Our studio translates your vision into detailed 2D architectural layouts, 3D renderings, material boards, and custom furniture concepts.',
    deliverables: ['2D Floor Plan Options', '3D Photorealistic Renderings', 'Material & Fabric Swatches'],
    duration: '3 – 4 Weeks',
    iconName: 'pen'
  },
  {
    number: 3,
    title: 'Plan',
    shortDesc: 'We refine every detail and bring the plan to life.',
    fullDesc: 'Together we review every fixture, finish, and textile sample. We finalize line-item pricing, confirm contractor schedules, and issue trade purchase orders.',
    deliverables: ['Itemized Procurement Schedule', 'Contractor Specification Docs', 'Confirmed Delivery Schedule'],
    duration: '2 Weeks',
    iconName: 'edit-3'
  },
  {
    number: 4,
    title: 'Execute',
    shortDesc: 'We manage and collaborate with trusted partners.',
    fullDesc: 'We oversee order management, trade logistics, custom fabrication, and site visits to ensure precision craftsmanship during construction.',
    deliverables: ['Weekly Progress Reports', 'On-Site Quality Checks', 'White-Glove Warehousing'],
    duration: '4 – 10 Weeks',
    iconName: 'briefcase'
  },
  {
    number: 5,
    title: 'Enjoy',
    shortDesc: 'Move in, relax, and love where you live.',
    fullDesc: 'Our white-glove reveal day! We install furniture, position fine artwork, style botanicals, and hand over your fully curated, serene home.',
    deliverables: ['Turnkey Installation', 'Care & Maintenance Guide', 'Complimentary Follow-up Refresh'],
    duration: '1 Day Install',
    iconName: 'heart'
  }
];

// Real guest reviews, sourced from Google Reviews (duplicates removed)
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'vivek',
    quote: "Cozy Retreat is truly a gem for anyone looking for a comfortable getaway. The ambiance is warm and inviting, making it feel like a home away from home. The rooms are spacious and well-furnished, ensuring a relaxing stay. The staff is attentive and friendly, always ready to assist with any requests. If you're seeking a peaceful escape, Cozy Retreat is the perfect choice! Highly recommended!",
    name: 'Vivek',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'V',
    rating: 5,
    date: '02 Jul 2026',
    tags: ['Comfortable place'],
    source: 'google',
  },
  {
    id: 'sunil',
    quote: 'Fine property. Amazing view and homely food, such a pleasant stay. Very peaceful and silent place to explore.',
    name: 'Sunil',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'S',
    rating: 5,
    date: '17 Feb 2026',
    tags: ['Good staff', 'Excellent property', 'Clean rooms', 'Easy booking', 'Good vibes', 'Great location'],
    source: 'google',
  },
  {
    id: 'vijay-vijay',
    quote: 'Such a wonderful property with amazing view. Food was so homely, rooms so tidy and clean, such a wonderful stay.',
    name: 'Vijay Vijay',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'V',
    rating: 5,
    date: '16 Feb 2026',
    tags: ['Clean rooms', 'Fresh food', 'Budget friendly', 'Group offers'],
    source: 'google',
  },
  {
    id: 'viven-smith',
    quote: "Cozy Retreat is truly a gem! The location is absolutely perfect, allowing easy access to local attractions while providing a serene atmosphere. The property itself is excellent, featuring well-appointed rooms and beautiful surroundings. The staff are friendly and attentive, making you feel right at home. Overall, it's a comfortable place that guarantees a delightful stay. Highly recommended!",
    name: 'Viven Smith',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'V',
    rating: 5,
    date: '16 Feb 2026',
    tags: ['Good staff', 'Excellent property', 'Comfortable place', 'Great location'],
    source: 'google',
  },
  {
    id: 'hemalatha-r',
    quote: "Cozy Retreat is an absolute gem! The good vibes and welcoming atmosphere instantly put me at ease. It's a comfortable place that caters to every budget, making it accessible for everyone. The location is perfect, close to local attractions, and the multi-language support is a thoughtful touch. Group offers make it even better for friends or family trips! The property is excellent; the lobby is tidy, and the authentic meals are simply delightful. I had a relaxing stay and would highly recommend Cozy Retreat to anyone looking.",
    name: 'Hemalatha R',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'H',
    rating: 5,
    date: '16 Feb 2026',
    tags: ['Relaxing stay', 'Excellent property', 'Tidy lobby', 'Multi-language support', 'Authentic meals', 'Great location'],
    source: 'google',
  },
  {
    id: 'vigneshwar',
    quote: 'I had an amazing experience at Cozy Retreat! The room was cozy and clean. The staff were friendly and helpful. I loved the beautiful view from my window. The breakfast was delicious, with many choices. It felt like a home away from home. I enjoyed relaxing and exploring the area. I will definitely come back again! Highly recommend Cozy Retreat for a great stay!',
    name: 'Vigneshwar',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'V',
    rating: 5,
    date: '16 Feb 2026',
    tags: ['Amazing experience'],
    source: 'google',
  },
  {
    id: 'karthick',
    quote: 'I had a wonderful stay at Cozy Retreat! The property is excellent, with beautiful surroundings and a welcoming atmosphere. The rooms are large and comfortable, making it easy to relax after a long day. Booking was quick and easy, which I really appreciated. Overall, Cozy Retreat is a fantastic choice for anyone looking for a pleasant getaway! Highly recommend!',
    name: 'Karthick',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'K',
    rating: 5,
    date: '16 Feb 2026',
    tags: ['Excellent property', 'Large rooms', 'Easy booking', 'Quick booking'],
    source: 'google',
  },
  {
    id: 'gopi',
    quote: 'Very nice property to enjoy with a group, had such a wonderful stay. All the services were top notch. Highly recommended.',
    name: 'Gopi',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'G',
    rating: 4,
    date: '06 Feb 2026',
    source: 'google',
  },
  {
    id: 'regina',
    quote: 'I had a great time at Cozy Retreat. The place is very easy to find and has a fantastic location. The staff is warm and welcoming, making me feel at home. The property itself is excellent, with clean rooms that are comfortable and cozy. Overall, my stay was wonderful, and I highly recommend it for anyone looking for leisure stays!',
    name: 'Regina',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'R',
    rating: 5,
    date: '05 Feb 2026',
    tags: ['Good staff', 'Excellent property', 'Clean rooms', 'Warm & welcoming', 'Great location', 'Easily accessible'],
    source: 'google',
  },
  {
    id: 'puppy-lallu',
    quote: 'Very nice property with amazing view, staff are so helpful. Food was delicious, such a wonderful experience. Our whole family enjoyed a lot.',
    name: 'Puppy Lallu',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'P',
    rating: 5,
    date: '11 Feb 2026',
    tags: ['Relaxing stay', 'Excellent property', 'Quick booking', 'Easy reservations', 'Comfortable place', 'Group offers'],
    source: 'google',
  },
  {
    id: 'selvi-seba',
    quote: 'My stay at Cozy Retreat was simply delightful! The property is immaculate, exuding warmth and charm. Each meal was a culinary delight, featuring fresh ingredients that tantalized my taste buds. The atmosphere was tranquil, making for a truly relaxing getaway. The staff were welcoming and attentive, ensuring every moment was enjoyable. Highly recommend!',
    name: 'Selvi Seba',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'S',
    rating: 5,
    date: '11 Feb 2026',
    tags: ['Relaxing stay', 'Excellent property', 'Tasty food', 'Fresh food', 'Warm & welcoming'],
    source: 'google',
  },
  {
    id: 'james-karthi',
    quote: "I recently stayed at Cozy Retreat and it was a fantastic experience! The rooms were impeccably clean and well-maintained, ensuring a comfortable stay. The lobby was tidy and welcoming, setting the perfect mood upon arrival. Plus, it's incredibly budget-friendly with great offers for groups! Ideal for families or friends looking to unwind without breaking the bank. Highly recommend!",
    name: 'James Karthi',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'J',
    rating: 5,
    date: '04 Feb 2026',
    tags: ['Clean rooms', 'Tidy lobby', 'Budget friendly', 'Group offers'],
    source: 'google',
  },
  {
    id: 'esther-baby-esther',
    quote: 'I had an excellent stay at Cozy Retreat! The lobby is very tidy and welcoming. My room was clean and comfortable, perfect for relaxing. The staff were nice and always ready to help. I felt at home here. I highly recommend Cozy Retreat for anyone looking for a great place to relax!',
    name: 'Esther Baby Esther',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'E',
    rating: 5,
    date: '04 Feb 2026',
    tags: ['Relaxing stay', 'Nice staff', 'Clean rooms', 'Tidy lobby'],
    source: 'google',
  },
  {
    id: 'roselin-wesly',
    quote: 'My stay at Cozy Retreat was exceptional! The budget-friendly prices made it perfect for our group getaway. The property was immaculate, with clean rooms that offered a serene atmosphere. We enjoyed fresh, delicious food daily and the good vibes were contagious. Booking was a breeze, making our experience even more enjoyable. Highly recommend!',
    name: 'Roselin Wesly',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'R',
    rating: 5,
    date: '04 Feb 2026',
    tags: ['Excellent property', 'Clean rooms', 'Easy booking', 'Fresh food', 'Good vibes', 'Budget friendly', 'Group offers'],
    source: 'google',
  },
  {
    id: 'sagai-pappu',
    quote: 'I recently had the pleasure of staying at Cozy Retreat, and it was truly an excellent experience! The easy booking process made planning my trip a breeze. The multi-language support was a thoughtful touch, making communication seamless. I was impressed by the large rooms that offered ample space for relaxation. Overall, Cozy Retreat is an excellent property that I highly recommend for a perfect getaway!',
    name: 'Sagai Pappu',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'S',
    rating: 5,
    date: '04 Feb 2026',
    tags: ['Excellent property', 'Large rooms', 'Multi-language support', 'Easy booking'],
    source: 'google',
  },
  {
    id: 'richard-marshal',
    quote: "I had an excellent stay at Cozy Retreat! The staff was warm and welcoming, making us feel right at home. It's very family-friendly with fun activities for kids. Check-in was super fast, so we could start our vacation quickly. The atmosphere is cozy and nice. I highly recommend Cozy Retreat for a great family getaway!",
    name: 'Richard Marshal',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'R',
    rating: 5,
    date: '04 Feb 2026',
    tags: ['Good staff', 'Fast check-in', 'Warm & welcoming', 'Family-friendly'],
    source: 'google',
  },
  {
    id: 'amenda',
    quote: 'I had an excellent stay at Cozy Retreat! The location is fantastic, making it easy to explore the area. The wide range of facilities kept us entertained, and booking was quick and easy. Our rooms were large, clean, and very comfortable. The food was delicious, too! The management was friendly and welcoming, plus they offer great deals for groups. Highly recommend!',
    name: 'Amenda',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'A',
    rating: 5,
    date: '04 Feb 2026',
    tags: ['Good management', 'Large rooms', 'Clean rooms', 'Easy booking', 'Warm & welcoming', 'Great location'],
    source: 'google',
  },
  {
    id: 'san-satiz',
    quote: 'Very good property..... Staffs are very friendly.... Recommended for all.',
    name: 'San Satiz',
    location: 'Stayed at Cozy Retreat, Ooty',
    avatar: 'S',
    rating: 5,
    source: 'google',
  },
];

export const STYLE_QUIZ_QUESTIONS: StyleQuizQuestion[] = [
  {
    id: 1,
    title: 'How do you want your home to make you feel?',
    subtitle: 'Select the mood that speaks to your soul.',
    options: [
      {
        id: 'opt1',
        label: 'Grounded & Uncluttered',
        desc: 'Clean lines, raw timber, and uncluttered spatial flow.',
        archetype: 'earthy-minimalist'
      },
      {
        id: 'opt2',
        label: 'Warm, Soft & Organic',
        desc: 'Curved silhouettes, tactile bouclé, and soft plaster walls.',
        archetype: 'organic-modern'
      },
      {
        id: 'opt3',
        label: 'Zen & Mindful',
        desc: 'Low-profile furniture, muted clay tones, and serene bamboo textures.',
        archetype: 'japandi-warmth'
      },
      {
        id: 'opt4',
        label: 'Sun-Drenched Sanctuary',
        desc: 'Terra cotta hearths, whitewashed stone, and olive accents.',
        archetype: 'mediterranean-sanctuary'
      }
    ]
  },
  {
    id: 2,
    title: 'Which material palette calls to you most?',
    subtitle: 'Touch is just as important as sight in organic design.',
    options: [
      {
        id: 'opt2_1',
        label: 'Limewash Plaster & Soapstone',
        desc: 'Matte textures with deep charcoal and chalk tones.',
        archetype: 'earthy-minimalist'
      },
      {
        id: 'opt2_2',
        label: 'White Oak & Bouclé Fabric',
        desc: 'Soft cream tones, honey wood, and cloud-like seating.',
        archetype: 'organic-modern'
      },
      {
        id: 'opt2_3',
        label: 'Aged Cedar & Natural Linen',
        desc: 'Light beige, woven wicker, and tactile wabi-sabi details.',
        archetype: 'japandi-warmth'
      },
      {
        id: 'opt2_4',
        label: 'Handmade Zellige & Terracotta',
        desc: 'Earthy warmth, raw clay, and unlacquered warm brass.',
        archetype: 'mediterranean-sanctuary'
      }
    ]
  },
  {
    id: 3,
    title: 'What is your primary design goal?',
    subtitle: 'Tell us what transformation you want for your space.',
    options: [
      {
        id: 'opt3_1',
        label: 'Full Whole-Home Elevation',
        desc: 'Complete architectural layout & interior overhaul.',
        archetype: 'organic-modern'
      },
      {
        id: 'opt3_2',
        label: 'Kitchen & Bathroom Wellness Sanctuary',
        desc: 'Focus on daily culinary and bath rituals.',
        archetype: 'japandi-warmth'
      },
      {
        id: 'opt3_3',
        label: 'Curated Styling & Art Layering',
        desc: 'Finishing touches, art curation, and textile magic.',
        archetype: 'earthy-minimalist'
      },
      {
        id: 'opt3_4',
        label: 'Virtual Design Guidance',
        desc: 'A clear room-by-room blueprint I can implement at my pace.',
        archetype: 'mediterranean-sanctuary'
      }
    ]
  }
];

export const STYLE_RESULTS: Record<string, StyleResult> = {
  'organic-modern': {
    title: 'Organic Modern Luxury',
    tagline: 'Sculptural elegance meets grounded natural warmth.',
    description: 'Your aesthetic balances architectural precision with soft, fluid forms. You thrive in light-filled spaces anchored by rich white oak, limewash plaster, and tactile cream bouclé.',
    materials: ['Limewash Plaster', 'White Oak', 'Cream Bouclé', 'Honed Travertine', 'Unlacquered Brass'],
    recommendedColors: ['#F8F3EA (Ivory Canvas)', '#5e6540 (Sage Olive)', '#46483e (Warm Charcoal)', '#c4774f (Terracotta)'],
    heroImage: '/images/ooty_cozy_retreat_villa_view.png',
    recommendedService: 'Full-Service Interior Design'
  },
  'earthy-minimalist': {
    title: 'Earthy Minimalist',
    tagline: 'Quiet luxury distilled to pure form and tactile substance.',
    description: 'You value calm over clutter. Your ideal sanctuary utilizes low-contrast neutral tones, raw soapstone, matte plaster finishes, and curated vintage objects.',
    materials: ['Matte Clay Plaster', 'Soapstone', 'Raw Belgian Linen', 'Ebonized Oak'],
    recommendedColors: ['#dfd9d1 (Soft Stone)', '#201b16 (Charcoal)', '#5e6540 (Olive Leaf)'],
    heroImage: '/images/ooty_cozy_retreat_family_hall.png',
    recommendedService: 'Styling & Decor'
  },
  'japandi-warmth': {
    title: 'Japandi Warmth',
    tagline: 'The timeless intersection of Scandinavian function & Japanese wabi-sabi.',
    description: 'Your ideal home is a serene haven celebrating craftsmanship, understated simplicity, natural light, and organic textures that age gracefully.',
    materials: ['Aged Cedar Slats', 'Hand-thrown Ceramics', 'Woven Seagrass', 'Frosted Glass'],
    recommendedColors: ['#F8F3EA (Rice Paper)', '#89502b (Warm Amber)', '#5e6540 (Forest Olive)'],
    heroImage: '/images/ooty_cozy_retreat_sideview.png',
    recommendedService: 'Kitchen & Bath Design'
  },
  'mediterranean-sanctuary': {
    title: 'Mediterranean Coastal Sanctuary',
    tagline: 'Sun-kissed earth, arced stone openings, and soulful living.',
    description: 'You are inspired by coastal landscapes, warm terra cotta floors, breeze-filled linen drapes, and organic stone surfaces made for gathering.',
    materials: ['Terracotta Tile', 'Tadelakt Plaster', 'Rattan & Bamboo', 'Aged Walnut'],
    recommendedColors: ['#c4774f (Clay Terracotta)', '#f0e9df (Sunwashed Linen)', '#5e6540 (Wild Sage)'],
    heroImage: '/images/ooty_cozy_retreat_sunsetview.png',
    recommendedService: 'Full-Service Interior Design'
  }
};

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'organic-shapes',
    title: 'Incorporating Organic Shapes & Soft Curves into Modern Living',
    category: 'DESIGN ARCHITECTURE',
    readTime: '4 min read',
    date: 'August 2026',
    excerpt: 'Discover how arched doorways, curved sofa silhouettes, and bio-centric forms relieve daily stress and create intuitive spatial rhythm.',
    content: [
      'For decades, modern interior architecture was dominated by rigid right angles and hard boxy lines. While clean, this geometric harshness can subconscious signal tension in our brains.',
      'At Cozy Retreat, we draw inspiration from nature’s curves—the sweeping contours of river stones, rolling sand dunes, and unfurling leaves. Integrating gentle archways and rounded furniture softens visual tension.',
      'When choosing key pieces, consider a sofa with an organic curved backrest paired with a honed travertine coffee table. The resulting flow feels intuitive and welcoming.'
    ],
    image: '/images/ooty_cozy_retreat_villa_view.png',
    author: 'Marisa'
  },
  {
    id: 'psychology-earth-tones',
    title: 'The Psychology of Earth Tones & Natural Daylight',
    category: 'WELLNESS LIVING',
    readTime: '6 min read',
    date: 'July 2026',
    excerpt: 'How olive greens, warm ivory plasters, and unlacquered metals regulate circadian balance and foster deep grounding.',
    content: [
      'Color is not merely aesthetic—it is a physiological experience. Bright stark whites bounce harsh light, whereas warm ivory and subtle sage plasters absorb glare and soothe the optical nerves.',
      'By pairing natural linen curtains that filter sunlight with raw wood textures, a home becomes a living canvas that changes gracefully throughout the day.'
    ],
    image: '/images/ooty_cozy_retreat_family_hallview.png',
    author: 'Marisa'
  }
];
