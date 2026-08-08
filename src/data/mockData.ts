import { Service, Project, Testimonial, ProcessStep, StyleQuizQuestion, StyleResult, JournalArticle } from '../types';

export const HERO_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuBcln41fyKhfdGkPLmsYfWJ6LL85EsL8oz4JmeDty-6aT_W66qvaA0IK_cHpz0w9Qj7nsI8Tiz760LvSgzs4sPPtembHSDN2ZiOqcWatVfWRZno0L3Kv1z2CRQbTaDs7zmhtYUS2tQpMK7IfMeSdLDM2IB6D1KoIvvdksRBS7kl3dLGH3lY1P04Kn8Ov23D_goJGPY--0Lz9flhZCGDs9OpIEueGkpVv5vqKLjnGp0waEaer6HM5YQX";

export const SERVICES: Service[] = [
  {
    id: 'full-service',
    title: 'Full-Service Interior Design',
    description: 'From concept to completion, we handle every detail with care.',
    iconName: 'sparkles',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBENTwQsmXCBpo15ufO6a1owh-SJfpvvxXmTVyzdGrNbNJHo2yOuZ_3bIJ_gIUvDqtlA164ymMD3myFHePu56pOJgLBnXrrbZMVLnTT1-yPWt1KG3WT78LO_iNmTz2TjJnN4vkkqpjlwQfXwobrpEtBUKrkJlQSzHzlMmfsQpzGEct83MI64kJqioHVuFSKe0vq94Gs00l3Vf2BuZBGyckoM2Sw6Pm4UdamwtXCLrirnBoLEEw_J-Ai',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnzwqQ2vaojBTJU-7Hv2B2vgJUo4AXix08BrOjBicz8Kdy4IdE3onow1EwbCZzaTuyUGM79aFncc_5xFsKFsMqE7gVhCn8vr4L-YOqSvbmKPz1FKPW0EoSszMXkVevntvCUiM93RRgg5udUdnpwSuCDhZN2LmUrx1g2ahJH_CgkxgsMnouW9pmIcz1bpWbJd06ge93FZxgVFnmVrKbsfimGc3zyULHhEW8-oPQEpqzQTpmvpouV6NL',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC2zXcnpTIybXr4EbsFpIsPXf8LLa2K5l15kvoNSBgIPrEQfSTQsNm28EJoiXc40C6HwsazFmAaRHjR93D3kPVn7wzhY3jezwtY1WVtfJXM0z_HM4i5jcfC0fhbzCIqGiMj0P7h2wKPEWIh_ZzaLqvHLEY6yA35XecAPNPxNcOC_-F9Q6B3avGBssnb1TvJDULNEK-GAzAcAKyEuWzn-R2zl0opEYUAz_xaPjDzO6ZHtkmVNxoSoD7L',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpSYyq54ZwDaAP26rxRa236AzFQ4SqY3RWjf6d40CaD4bk587QylZRH9qiDFDKH-Op2XyIZ1shwiLNqJ9luyv-qxf8C2Q3I0CzuZgcXLNue8zPHCEwiQYYssKcyumU93WWCuPhwgkJZfu--u6BK5XFP6zUwFXv5yHj3yFNPZHknVvUEoHQNS0bGRzoqpg0ZLLnglBi-cRpYTRsVHubzD9Du2SFPAjPoHM65kK2Wj4ey6WLXtBL4iFJ',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNNJci1vFUSiC9raDbhhaazJEnmqT_YD-Ir9Sv2ne0IJthemNxvmZM8xmAyGHQKgOJ5rhgq8ClelxS6A5ipzKdBaXWuEVTr3Tciy0KdximL8spyTsXGJLHo8Ax3xlwlJc9r_pWBGTjGFUOnfaix919s7twNmpzg2kbqPEmPw8Pac1Msvtwd7HnDkjaXfRVhWafBvEcSsq2N973BT5MLLiieJ5ao00dmLTqctBXk8uxc6TW0tddhm0D',
    description: 'A light-filled sanctuary combining whitewashed oak, lime plaster walls, and custom curved boucle seating designed to foster quiet reflection.',
    scope: 'Full Living & Dining Room Renovation',
    timeline: '12 Weeks',
    sqft: '2,800 sq ft',
    materialPalette: ['Limewash Plaster', 'White Oak', 'Organic Bouclé', 'Travertine', 'Raw Linen'],
    clientQuote: 'Marisa transformed our living space into an oasis of calm that immediately grounds us after a long day.',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCNNJci1vFUSiC9raDbhhaazJEnmqT_YD-Ir9Sv2ne0IJthemNxvmZM8xmAyGHQKgOJ5rhgq8ClelxS6A5ipzKdBaXWuEVTr3Tciy0KdximL8spyTsXGJLHo8Ax3xlwlJc9r_pWBGTjGFUOnfaix919s7twNmpzg2kbqPEmPw8Pac1Msvtwd7HnDkjaXfRVhWafBvEcSsq2N973BT5MLLiieJ5ao00dmLTqctBXk8uxc6TW0tddhm0D',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBcln41fyKhfdGkPLmsYfWJ6LL85EsL8oz4JmeDty-6aT_W66qvaA0IK_cHpz0w9Qj7nsI8Tiz760LvSgzs4sPPtembHSDN2ZiOqcWatVfWRZno0L3Kv1z2CRQbTaDs7zmhtYUS2tQpMK7IfMeSdLDM2IB6D1KoIvvdksRBS7kl3dLGH3lY1P04Kn8Ov23D_goJGPY--0Lz9flhZCGDs9OpIEueGkpVv5vqKLjnGp0waEaer6HM5YQX'
    ]
  },
  {
    id: 'mossy-glen',
    title: 'Mossy Glen Kitchen',
    location: 'Seattle, Washington',
    category: 'Kitchen',
    cornerClass: 'rounded-[40px]',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD515Oj7dAVTS-WhxAQMgbMaFKmK_HqH5ckqT8puICl7tFQhlsJzDLJWZ9c_YJJd6eQAsqsCyJu-6gCEGAOmdxxERqZS6wD0Pz5JuNVBLnwTeawOBVIA2R4xUo0bAZl4iQBXYPVH7ba-HhAMb2WBZM_pUOAqRUoK0gT-lkmNUWk_38LGFdFqINInSJEbLkZfovrXynj6gFU-QFBcJkTQKDNQd9500MJHCXX1ZzrA4JUvfaaxgYoDECD',
    description: 'An earthy culinary kitchen embracing moss green custom cabinetry, unlacquered brass hardware, and reclaimed cedar ceiling beams.',
    scope: 'Complete Kitchen Remodel & Pantry',
    timeline: '10 Weeks',
    sqft: '650 sq ft',
    materialPalette: ['Moss Green Cabinetry', 'Unlacquered Brass', 'Reclaimed Cedar', 'Soapstone Countertops', 'Handmade Zellige Tile'],
    clientQuote: 'Cooking in this kitchen is now our favorite daily ritual. The harmony of textures feels effortless.',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD515Oj7dAVTS-WhxAQMgbMaFKmK_HqH5ckqT8puICl7tFQhlsJzDLJWZ9c_YJJd6eQAsqsCyJu-6gCEGAOmdxxERqZS6wD0Pz5JuNVBLnwTeawOBVIA2R4xUo0bAZl4iQBXYPVH7ba-HhAMb2WBZM_pUOAqRUoK0gT-lkmNUWk_38LGFdFqINInSJEbLkZfovrXynj6gFU-QFBcJkTQKDNQd9500MJHCXX1ZzrA4JUvfaaxgYoDECD',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCnzwqQ2vaojBTJU-7Hv2B2vgJUo4AXix08BrOjBicz8Kdy4IdE3onow1EwbCZzaTuyUGM79aFncc_5xFsKFsMqE7gVhCn8vr4L-YOqSvbmKPz1FKPW0EoSszMXkVevntvCUiM93RRgg5udUdnpwSuCDhZN2LmUrx1g2ahJH_CgkxgsMnouW9pmIcz1bpWbJd06ge93FZxgVFnmVrKbsfimGc3zyULHhEW8-oPQEpqzQTpmvpouV6NL'
    ]
  },
  {
    id: 'sunset-cliffs',
    title: 'Sunset Cliffs Home',
    location: 'San Diego, California',
    category: 'Full Residence',
    cornerClass: 'rounded-[40px]',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkKI6CbhNf7hFqbc13i-NZ9iwOhF5nLCf_Y4ysajaOnUtvIdwbZPtsiF3jSdLTwvA2GWx-Hg4wgqPCrojSmOP-hN_uPjo3GEuQNwMbCU0poJPgBVmQL9-TZTMXTm9BJc-f8Oohg2Ycnj0QagaPNpGMZGwvNeQsf661dKoKoQyhO-ij96mPOGJrg_LoPc2bL8YfWRyngOPt8qkNL15GoqRlZj_vCozfrRr36OllRjp4LFiZzNPzx_oo',
    description: 'Coastal Mediterranean organic architecture featuring arched doorways, terra cotta floor tiles, and open indoor-outdoor flow toward ocean views.',
    scope: 'Whole Home Interior Design & Furnishings',
    timeline: '18 Weeks',
    sqft: '3,600 sq ft',
    materialPalette: ['Terra Cotta Tile', 'Tadelakt Plaster', 'Rattan', 'Aged Oak', 'Bronze Accent Fixtures'],
    clientQuote: 'The seamless flow between indoors and outdoors embodies true California coastal luxury.',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCkKI6CbhNf7hFqbc13i-NZ9iwOhF5nLCf_Y4ysajaOnUtvIdwbZPtsiF3jSdLTwvA2GWx-Hg4wgqPCrojSmOP-hN_uPjo3GEuQNwMbCU0poJPgBVmQL9-TZTMXTm9BJc-f8Oohg2Ycnj0QagaPNpGMZGwvNeQsf661dKoKoQyhO-ij96mPOGJrg_LoPc2bL8YfWRyngOPt8qkNL15GoqRlZj_vCozfrRr36OllRjp4LFiZzNPzx_oo'
    ]
  },
  {
    id: 'caldera-bath',
    title: 'Caldera Bathroom',
    location: 'Portland, Oregon',
    category: 'Bath',
    cornerClass: 'rounded-t-[40px] rounded-br-[40px]',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBT0r9vrUQsMuKGZn0mwbka-wPHcaygvOAmov1MB7IAXGpYcy_30ON1OIKF8knGO4lRaCf4LM2MJCo0LHOdx2s29LKmzTV_CaWPVJwiUmgHqJr29uSBkBDGule7Dqmp2ZdDhvG7ZDBvoLwdOldeYWdcindCy_xZEfrjP_sx1axZuVKzYBFvCDF-hY1Hj-nW5ZjUMZr9r_n5Ra-p66VS89XT3OisCWZ7Jq3Vb9Hmv99YTxXozceF-BfB',
    description: 'A spa-like primary bathroom retreat built with monolithic stone soaking tub, warm cedar slat walls, and soft integrated ambient niche lighting.',
    scope: 'Primary Suite Bath Transformation',
    timeline: '8 Weeks',
    sqft: '420 sq ft',
    materialPalette: ['Volcanic Stone', 'Cedar Slats', 'Matte Plaster', 'Brushed Copper', 'Frosted Fluted Glass'],
    clientQuote: 'Stepping into this bathroom feels like entering a world-class wellness spa in our own home.',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBT0r9vrUQsMuKGZn0mwbka-wPHcaygvOAmov1MB7IAXGpYcy_30ON1OIKF8knGO4lRaCf4LM2MJCo0LHOdx2s29LKmzTV_CaWPVJwiUmgHqJr29uSBkBDGule7Dqmp2ZdDhvG7ZDBvoLwdOldeYWdcindCy_xZEfrjP_sx1axZuVKzYBFvCDF-hY1Hj-nW5ZjUMZr9r_n5Ra-p66VS89XT3OisCWZ7Jq3Vb9Hmv99YTxXozceF-BfB'
    ]
  },
  {
    id: 'willow-creek',
    title: 'Willow Creek Retreat',
    location: 'Napa Valley, California',
    category: 'Retreat',
    cornerClass: 'rounded-[40px]',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBENTwQsmXCBpo15ufO6a1owh-SJfpvvxXmTVyzdGrNbNJHo2yOuZ_3bIJ_gIUvDqtlA164ymMD3myFHePu56pOJgLBnXrrbZMVLnTT1-yPWt1KG3WT78LO_iNmTz2TjJnN4vkkqpjlwQfXwobrpEtBUKrkJlQSzHzlMmfsQpzGEct83MI64kJqioHVuFSKe0vq94Gs00l3Vf2BuZBGyckoM2Sw6Pm4UdamwtXCLrirnBoLEEw_J-Ai',
    description: 'A peaceful vineyard retreat featuring layered earth tones, exposed oak beams, hand-woven linens, and soft morning natural light.',
    scope: 'Primary Guest Suite & Sitting Room',
    timeline: '9 Weeks',
    sqft: '1,200 sq ft',
    materialPalette: ['Raw Silk', 'Natural Clay', 'Brushed Brass', 'Woven Seagrass', 'Aged Walnut'],
    clientQuote: 'Terra Interiors brought a quiet luxury to our Napa estate that our guests rave about.',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBENTwQsmXCBpo15ufO6a1owh-SJfpvvxXmTVyzdGrNbNJHo2yOuZ_3bIJ_gIUvDqtlA164ymMD3myFHePu56pOJgLBnXrrbZMVLnTT1-yPWt1KG3WT78LO_iNmTz2TjJnN4vkkqpjlwQfXwobrpEtBUKrkJlQSzHzlMmfsQpzGEct83MI64kJqioHVuFSKe0vq94Gs00l3Vf2BuZBGyckoM2Sw6Pm4UdamwtXCLrirnBoLEEw_J-Ai'
    ]
  }
];

export const FOUNDER_DATA = {
  name: 'Marisa',
  title: 'Founder & Principal Designer',
  quote: 'Designing with intention. Rooted in nature.',
  bioParagraph1: "Hi, I'm Marisa. Terra Interiors was born from my love of natural materials, mindful living, and the belief that our homes should support our well-being.",
  bioParagraph2: 'Every project is a collaboration. I take the time to understand your story, your needs, and your lifestyle to create spaces that are as beautiful as they are meaningful.',
  imageMain: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAZ6BUr_Yovegohcq-6aCqswSENQtLW10507SCBv2gJ43--EwrUo5v8mJgC3cFYJsFOaUurDTkFgq2FJghPk8zHUv6hCvaoJyiLCeLaXL2fGRWLh1TdGjPg4zrtSzZrIqWhoIQQUncZcxKNfHKAguddvuIn7g0cbCFKIBAYiYEUeJ9varP0yk0vx5nSEakukWC5sg8H2_wzuxd2KmCj56oBsKcnidJsy72nTnA1s_YwJG6JBKB1O1OE',
  imageDetail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGGE1mi7nVCnybalLFYYbfQbGT8auSN2mA841slwfMNC8GUlAuptCRwxmc-q4TcJSIoi8tsQ__zVvFYo8Ibu3QqFeTrf1FQzyopBZ3NRRYMPfVSilWmvAdbZnzdp94XgbX7F1bEVJmDRE3wrCHNSmDapwWz5DDuEhexatQRnpe4okXBDG84v0En34Y6vPE5l4V_70xZrVpjW22GmTPFMD5oxshvJOY6Sb2bvMmmI8iKNe1el37TqBm',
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

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'jessica-t',
    quote: 'Marisa completely transformed our home into a peaceful retreat. She listened so deeply and brought beauty to every little detail.',
    name: 'JESSICA T.',
    location: 'Austin, Texas',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTad18_h9zFJaizxF_bSiGj49qdtV6DrPzbRwdwveq8mlFjcr6E02IogH_mkgpLDiRXG-OVRNIK3-v8_qf6Zk8PPiNenff1cjDg34ELwlNaaSUVG6GGvbrZQIqtmxmfar8ppr_SOrIDdI3GRWYFw4j2o87jS9AFI0F7sqlEPm8CMRbnz4MWFD6LMlERRPpGr7dbVXkvOTOpHiDpmwzFCoS87Oi0uP3vVbdh0Q8XvlxjoQjxvzK5ZOg',
    projectTitle: 'Sagewood Residence'
  },
  {
    id: 'daniel-kyle',
    quote: 'The process was seamless and so enjoyable. Our space feels elevated, calm, and truly ours.',
    name: 'DANIEL & KYLE',
    location: 'Seattle, Washington',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgkfe12NLRUPLl2_f2cvElDepMW3HOd2kR2GHw1QclEmX46BOHBMfen9VZoPnwxkqhqcmn0stw6Q9LzVumzwGIRwg10IJZLUGC2_m40AvpPBtAlQfPmKR5ktDu7JD47V75QJkjt2PJTs3muUs9DIVSe0a0l6yb1PA3EFoR5_fdzJmYBDVwB3gL7ocGQdlc6rKwVt8alEFkPyJxibogCx71BpJq8aCv1NTVy_lWanV4hZsdlQPaqlGy',
    projectTitle: 'Mossy Glen Kitchen'
  },
  {
    id: 'michelle-r',
    quote: 'Terra Interiors exceeded every expectation. Thoughtful, professional, and incredibly talented.',
    name: 'MICHELLE R.',
    location: 'Napa Valley, California',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6duG2FMrSwTjPVJ9GuX3naCEw19Eru_cF9JPpFOtt4Uo8sIYqJj3hfEmgAPWT6VR3sEpga3VdPkaG6DCd7dXPkSiO77FvDcf3xWo5mx0q8lCJesXwEpe9ZFXGRY7j3oMwXSFtOIcSCB_IhbP2xMN4V9VoLFSa7QDa2v4IcbwDjU2r03pDhHg5sVK3nxbQgaxI2xZAgUpelwzyqOLnN3lVITcob01GxX2GKfFlI7W5mk5HhYK4XjbM',
    projectTitle: 'Willow Creek Retreat'
  }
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
    heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcln41fyKhfdGkPLmsYfWJ6LL85EsL8oz4JmeDty-6aT_W66qvaA0IK_cHpz0w9Qj7nsI8Tiz760LvSgzs4sPPtembHSDN2ZiOqcWatVfWRZno0L3Kv1z2CRQbTaDs7zmhtYUS2tQpMK7IfMeSdLDM2IB6D1KoIvvdksRBS7kl3dLGH3lY1P04Kn8Ov23D_goJGPY--0Lz9flhZCGDs9OpIEueGkpVv5vqKLjnGp0waEaer6HM5YQX',
    recommendedService: 'Full-Service Interior Design'
  },
  'earthy-minimalist': {
    title: 'Earthy Minimalist',
    tagline: 'Quiet luxury distilled to pure form and tactile substance.',
    description: 'You value calm over clutter. Your ideal sanctuary utilizes low-contrast neutral tones, raw soapstone, matte plaster finishes, and curated vintage objects.',
    materials: ['Matte Clay Plaster', 'Soapstone', 'Raw Belgian Linen', 'Ebonized Oak'],
    recommendedColors: ['#dfd9d1 (Soft Stone)', '#201b16 (Charcoal)', '#5e6540 (Olive Leaf)'],
    heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBENTwQsmXCBpo15ufO6a1owh-SJfpvvxXmTVyzdGrNbNJHo2yOuZ_3bIJ_gIUvDqtlA164ymMD3myFHePu56pOJgLBnXrrbZMVLnTT1-yPWt1KG3WT78LO_iNmTz2TjJnN4vkkqpjlwQfXwobrpEtBUKrkJlQSzHzlMmfsQpzGEct83MI64kJqioHVuFSKe0vq94Gs00l3Vf2BuZBGyckoM2Sw6Pm4UdamwtXCLrirnBoLEEw_J-Ai',
    recommendedService: 'Styling & Decor'
  },
  'japandi-warmth': {
    title: 'Japandi Warmth',
    tagline: 'The timeless intersection of Scandinavian function & Japanese wabi-sabi.',
    description: 'Your ideal home is a serene haven celebrating craftsmanship, understated simplicity, natural light, and organic textures that age gracefully.',
    materials: ['Aged Cedar Slats', 'Hand-thrown Ceramics', 'Woven Seagrass', 'Frosted Glass'],
    recommendedColors: ['#F8F3EA (Rice Paper)', '#89502b (Warm Amber)', '#5e6540 (Forest Olive)'],
    heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBT0r9vrUQsMuKGZn0mwbka-wPHcaygvOAmov1MB7IAXGpYcy_30ON1OIKF8knGO4lRaCf4LM2MJCo0LHOdx2s29LKmzTV_CaWPVJwiUmgHqJr29uSBkBDGule7Dqmp2ZdDhvG7ZDBvoLwdOldeYWdcindCy_xZEfrjP_sx1axZuVKzYBFvCDF-hY1Hj-nW5ZjUMZr9r_n5Ra-p66VS89XT3OisCWZ7Jq3Vb9Hmv99YTxXozceF-BfB',
    recommendedService: 'Kitchen & Bath Design'
  },
  'mediterranean-sanctuary': {
    title: 'Mediterranean Coastal Sanctuary',
    tagline: 'Sun-kissed earth, arced stone openings, and soulful living.',
    description: 'You are inspired by coastal landscapes, warm terra cotta floors, breeze-filled linen drapes, and organic stone surfaces made for gathering.',
    materials: ['Terracotta Tile', 'Tadelakt Plaster', 'Rattan & Bamboo', 'Aged Walnut'],
    recommendedColors: ['#c4774f (Clay Terracotta)', '#f0e9df (Sunwashed Linen)', '#5e6540 (Wild Sage)'],
    heroImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkKI6CbhNf7hFqbc13i-NZ9iwOhF5nLCf_Y4ysajaOnUtvIdwbZPtsiF3jSdLTwvA2GWx-Hg4wgqPCrojSmOP-hN_uPjo3GEuQNwMbCU0poJPgBVmQL9-TZTMXTm9BJc-f8Oohg2Ycnj0QagaPNpGMZGwvNeQsf661dKoKoQyhO-ij96mPOGJrg_LoPc2bL8YfWRyngOPt8qkNL15GoqRlZj_vCozfrRr36OllRjp4LFiZzNPzx_oo',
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
      'At Terra Interiors, we draw inspiration from nature’s curves—the sweeping contours of river stones, rolling sand dunes, and unfurling leaves. Integrating gentle archways and rounded furniture softens visual tension.',
      'When choosing key pieces, consider a sofa with an organic curved backrest paired with a honed travertine coffee table. The resulting flow feels intuitive and welcoming.'
    ],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcln41fyKhfdGkPLmsYfWJ6LL85EsL8oz4JmeDty-6aT_W66qvaA0IK_cHpz0w9Qj7nsI8Tiz760LvSgzs4sPPtembHSDN2ZiOqcWatVfWRZno0L3Kv1z2CRQbTaDs7zmhtYUS2tQpMK7IfMeSdLDM2IB6D1KoIvvdksRBS7kl3dLGH3lY1P04Kn8Ov23D_goJGPY--0Lz9flhZCGDs9OpIEueGkpVv5vqKLjnGp0waEaer6HM5YQX',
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
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCnzwqQ2vaojBTJU-7Hv2B2vgJUo4AXix08BrOjBicz8Kdy4IdE3onow1EwbCZzaTuyUGM79aFncc_5xFsKFsMqE7gVhCn8vr4L-YOqSvbmKPz1FKPW0EoSszMXkVevntvCUiM93RRgg5udUdnpwSuCDhZN2LmUrx1g2ahJH_CgkxgsMnouW9pmIcz1bpWbJd06ge93FZxgVFnmVrKbsfimGc3zyULHhEW8-oPQEpqzQTpmvpouV6NL',
    author: 'Marisa'
  }
];
