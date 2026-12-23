export const navigationItems = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Robotics', to: '/robotics' },
  { label: 'Services', to: '/freelance' },
  { label: 'Experience', to: '/experience' },
  { label: 'Contact', to: '/contact' },
]

export const brandProfile = {
  name: 'Mohamed Mufassir',
  monogram: 'MR',
  title: 'Computer Systems Engineering Undergraduate | Co-Founder @ TechTitude Labs',
  tagline: 'Embedded Systems, Autonomous Robotics, IoT & Full-Stack Software Engineering',
  summary:
    'Computer Systems Engineering undergraduate at SLIIT and Co-Founder of TechTitude Labs. Engineering bare-metal microcontroller firmware, closed-loop robotics, IoT platforms, and production web & desktop software.',
  location: 'Thihariya, Sri Lanka',
  education: 'BSc (Hons) in Computer Systems Engineering, SLIIT',
  availability: 'Open for Engineering Roles, Freelance Builds & R&D Collaborations',
}

export const heroRoles = [
  'EMBEDDED SYSTEMS',
  'AUTONOMOUS ROBOTICS',
  'FULL-STACK SOFTWARE',
  'IOT & EDGE HARDWARE',
  'OPTICAL TELECOM',
]

export const techRibbonItems = [
  'C / Embedded C',
  'AVR Assembly',
  'ATmega328P',
  'ESP32-CAM',
  'Raspberry Pi',
  'PID Control',
  'FSM Logic',
  'React & TypeScript',
  'Three.js / 3D Web',
  'Electron.js',
  'Spring Boot',
  'PostgreSQL',
  'Fiber Optics',
  'Docker',
]

export const inlineMetrics = [
  { value: 18, suffix: '+', label: 'Systems & Websites Built' },
  { value: 8, suffix: '', label: 'Live Client Web Platforms' },
  { value: 8, suffix: '+', label: 'Hardware & Robotics Builds' },
  { value: 2024, suffix: '+', label: 'TechTitude Labs Venture' },
]

export const aboutHighlights = [
  {
    title: 'Bare-Metal & Real-Time Firmware',
    description:
      'Register-level Embedded C and AVR Assembly with deterministic interrupts, timer PWM, and tight hardware timing.',
  },
  {
    title: 'Autonomous Robotics & IoT Edge',
    description:
      'Closed-loop PID speed regulation, multi-sensor fusion, FSM navigation, and ESP32-CAM live wireless telemetry.',
  },
  {
    title: 'Production Web & Enterprise Software',
    description:
      'Interactive 3D web experiences, multilingual EdTech platforms, digital NFC executive identities, and desktop POS tools.',
  },
  {
    title: 'Telecom Infrastructure & Venture R&D',
    description:
      'Optical fiber rollout planning and full-cycle hardware + software prototyping through TechTitude Labs.',
  },
]

export const skillSections = [
  {
    title: 'Embedded, Microcontrollers & Hardware',
    group: 'hardware',
    items: [
      { name: 'Embedded C & Bare-Metal C', level: 92 },
      { name: 'AVR Assembly (ATmega328P)', level: 88 },
      { name: 'ESP32 / ESP32-CAM & IoT Telemetry', level: 90 },
      { name: 'Raspberry Pi & Sensor Interfacing', level: 89 },
      { name: 'PCB Prototyping & Digital Logic (FSM)', level: 85 },
    ],
  },
  {
    title: 'Software, Web & Desktop Engineering',
    group: 'software',
    items: [
      { name: 'React, Vite & Modern TypeScript', level: 94 },
      { name: 'UI/UX, Motion & Interactive 3D Web', level: 90 },
      { name: 'Electron.js Desktop & POS Systems', level: 88 },
      { name: 'Java Spring Boot & REST APIs', level: 84 },
      { name: 'PostgreSQL, SQLite & Docker', level: 86 },
    ],
  },
  {
    title: 'Control Dynamics & Protocols',
    group: 'hardware',
    items: [
      { name: 'Closed-Loop PID Motor Control', level: 90 },
      { name: 'UART / SPI / I2C Serial Buses', level: 91 },
      { name: 'WiFi / HTTP MJPEG & Cloud Bots', level: 88 },
      { name: 'Optical Fiber & Signal Processing', level: 82 },
    ],
  },
  {
    title: 'Core Languages & Tooling',
    group: 'software',
    items: [
      { name: 'C / C++ / Python / Java', level: 90 },
      { name: 'JavaScript / TypeScript / Tailwind', level: 94 },
      { name: 'Microchip Studio & Oscilloscope Debug', level: 87 },
      { name: 'Git, Vercel & Production Deployment', level: 92 },
    ],
  },
]

export const engineeringProcess = [
  {
    step: '01',
    title: 'Architecture & Scope',
    description: 'Define user workflows, timing budgets, protocol topology, hardware BOM, and system specs.',
  },
  {
    step: '02',
    title: 'Design & Schematic',
    description: 'Craft responsive UI prototypes or clocked digital logic, sensor conditioning, and PCB footprints.',
  },
  {
    step: '03',
    title: 'Firmware & Code',
    description: 'Author bare-metal AVR/ESP32 firmware, PID control loops, and production React/Spring Boot code.',
  },
  {
    step: '04',
    title: 'Bench & QA Validation',
    description: 'Validate RPM step response, signal integrity, mobile responsiveness, and edge faults.',
  },
  {
    step: '05',
    title: 'Production Rollout',
    description: 'Deploy dependable live websites, desktop POS tools, hardware-software systems, and fiber routes.',
  },
]

export const projectCards = [
  /* ========================================================================
     SOFTWARE & LIVE WEB APPLICATIONS (9 Projects — 7 Live Web + 2 Systems)
     ======================================================================== */
  {
    slug: 'study-universe-sl',
    category: 'software',
    subCategory: 'website',
    domain: 'software',
    domainLabel: 'EdTech Web Platform',
    type: 'Live Production Website',
    liveUrl: 'https://studyuniversesl.mohamedmufassir.me/',
    displayUrl: 'studyuniversesl.mohamedmufassir.me',
    title: 'Study Universe Sri Lanka — E-Learning Platform',
    seoTitle: 'Study Universe Sri Lanka E-Learning Platform — Built by Mohamed Mufassir',
    seoDescription:
      'Multilingual Sri Lankan e-learning platform covering O/L & A/L syllabuses, AI Study Tutor, practical lab demos, 3D mastery badges, and instructor-signed certificates.',
    keywords: [
      'Study Universe Sri Lanka',
      'Sri Lankan e-learning platform',
      'multilingual EdTech React web app',
      'AI Study Tutor web platform',
      'Mohamed Mufassir web development',
    ],
    summary:
      'A full-featured Sri Lankan e-learning platform for O/L, A/L, and tech learners featuring multilingual UI (English, Sinhala, Tamil), an AI Study Tutor, hands-on lab demos, and 3D mastery certificates.',
    stack: ['React', 'Tailwind CSS', 'Multilingual (EN/SI/TA)', 'AI Study Tutor', '3D Badges', 'Responsive UI'],
    architectureOverview:
      'Engineered to make structured academic and technical learning accessible across Sri Lanka. The platform organizes O/L and A/L syllabuses, step-by-step tutorials, practical live demos, and lab workflows behind a fast search-first hero, guided tour mode, free student/instructor portals, and seamless English, Sinhala, and Tamil language switching.',
    challengesAndLearnings:
      'Balancing information density for syllabuses, search discovery, trilingual typography, and interactive certification badges without cluttering mobile screens required a disciplined visual hierarchy, clear color contrast, and modular component architecture.',
    points: [
      'Designed trilingual interface supporting English, Sinhala, and Tamil learners seamlessly.',
      'Integrated course discovery search, guided tour flow, and student/instructor authentication entry points.',
      'Built visual 3D Mastery Badge & Instructor-Signed Certificate showcase mechanics to motivate completion.',
      'Engineered high-speed responsive layouts deployed live on a custom domain.',
    ],
    images: ['/images/projects/software/study-universe-sl.webp'],
    repo: null,
    systemHighlight: 'Trilingual (EN / සිං / தமிழ்) Sri Lankan EdTech platform combining O/L & A/L syllabuses, AI Study Tutor, and 3D Mastery Certification.',
    relatedSlugs: ['learning-management-system', 'm4r-constructions', 'zahara-flora'],
  },
  {
    slug: 'm4r-constructions',
    category: 'software',
    subCategory: 'website',
    domain: 'software',
    domainLabel: '3D Architecture Web App',
    type: 'Interactive 3D Website',
    liveUrl: 'https://m4rconstructions.vercel.app/',
    displayUrl: 'm4rconstructions.vercel.app',
    title: 'M4R Constructions × RM Architectural Studio',
    seoTitle: 'M4R Constructions Interactive 3D Architectural Visualizer — Mohamed Mufassir',
    seoDescription:
      'Interactive 3D PBR architectural visualizer and luxury construction portfolio for M4R Constructions & RM Architectural Studio in Negombo, Sri Lanka.',
    keywords: [
      'M4R Constructions',
      '3D architectural visualizer website',
      'luxury pool villas Negombo Sri Lanka',
      'WebGL React construction website',
      'Mohamed Mufassir frontend',
    ],
    summary:
      'An interactive 3D architectural visualizer and digital showcase for M4R Constructions & RM Architectural Studio — highlighting 20+ years of luxury pool villas, commercial towers, and bespoke interiors.',
    stack: ['React', 'Interactive 3D / WebGL', 'PBR Shaders', 'Architectural UI', 'Vercel'],
    architectureOverview:
      'Crafted as a luxury architectural web experience that pre-caches 3D PBR textures and lighting shaders upfront so visitors enjoy zero-lag transitions across villas, multi-storey residential towers, and studio interiors. The obsidian-and-gold editorial brand system reinforces prestige and architectural precision.',
    challengesAndLearnings:
      'Delivering WebGL 3D architectural visuals reliably across desktop and mobile GPUs demanded upfront shader warming, smooth progress staging, and lightweight asset management so transitions never stutter once loaded.',
    points: [
      'Built custom 3D shader & PBR texture pre-caching loader for fluid zero-lag architectural scene transitions.',
      'Unified dual-brand identity for M4R Constructions and RM Architectural Studio in an obsidian-gold UI.',
      'Showcased luxury pool villas, commercial/residential towers, structural engineering, and QS capabilities.',
      'Deployed production-ready bundle on Vercel with crisp typography and fast global edge delivery.',
    ],
    images: ['/images/projects/software/m4r-constructions.webp'],
    repo: null,
    systemHighlight: 'Interactive 3D WebGL architectural showcase with upfront PBR shader pre-warming and luxury obsidian-gold brand presentation.',
    relatedSlugs: ['zahara-flora', 'travel-ready-tours', 'study-universe-sl'],
  },
  {
    slug: 'saz-suisse',
    category: 'software',
    subCategory: 'website',
    domain: 'software',
    domainLabel: 'Luxury Jewellery & Gem Web',
    type: 'Live Production Website',
    liveUrl: 'https://sazsuizz.mohamedmufassir.me/',
    displayUrl: 'sazsuizz.mohamedmufassir.me',
    title: 'SAZ SUISSE — Gem & Jewellery Atelier',
    seoTitle: 'SAZ SUISSE Gem & Jewellery Website — Built by Mohamed Mufassir',
    seoDescription:
      'Luxury Swiss-inspired Ceylon Sapphire & 22K gold jewellery web platform for SAZ SUISSE Gem & Jewellery in Mirigama, Sri Lanka with collection search, bridal showcase, and WhatsApp custom orders.',
    keywords: [
      'SAZ SUISSE Gem and Jewellery',
      'Sri Lanka jewellery website design',
      'Ceylon Sapphire jewellery web platform',
      'luxury ecommerce React website',
      'Mohamed Mufassir web development',
    ],
    summary:
      'A luxury dark-gold editorial web platform for SAZ SUISSE Gem & Jewellery in Mirigama — showcasing 25+ years of Swiss goldsmithing mastery, certified untreated Ceylon Sapphires, bridal masterpieces, and bespoke WhatsApp custom orders.',
    stack: ['React', 'Editorial Luxury UI', 'Collection Search', 'Dark/Light Theme', 'WhatsApp Custom Orders'],
    architectureOverview:
      'Engineered with a warm obsidian-and-champagne-gold editorial palette tailored for fine jewellery photography. Features a top heritage bar, instant collection search, dedicated Masterpieces, Bridal, Heritage, and Jewellery Guide sections, light/dark theme toggle, and direct WhatsApp custom order conversion.',
    challengesAndLearnings:
      'Fine jewellery buyers look for hallmark trust signals and immediate bespoke consultation. Integrating certified Ceylon Sapphire & 22K solid gold hallmark callouts directly alongside the Royal Ceylon Sapphire Suite hero and one-tap WhatsApp custom ordering bridges luxury branding with high inquiry conversion.',
    points: [
      'Crafted obsidian-and-gold luxury brand system highlighting Swiss precision and 22K solid gold hallmarks.',
      'Structured navigation across Collections, Masterpieces, Bridal, Heritage, Jewellery Guide, and Custom Orders.',
      'Integrated instant collection search, adaptive theme toggle, and direct WhatsApp custom order CTAs.',
      'Deployed live on custom domain sazsuizz.mohamedmufassir.me with responsive desktop and mobile layouts.',
    ],
    images: ['/images/projects/software/saz-suisse.webp'],
    repo: null,
    systemHighlight: 'Luxury obsidian-and-gold jewellery storefront uniting Ceylon Sapphire storytelling, hallmark trust badges, and bespoke WhatsApp custom ordering.',
    relatedSlugs: ['zahara-flora', 'm4r-constructions', 'darrine-mortier'],
  },
  {
    slug: 'zahara-flora',
    category: 'software',
    subCategory: 'website',
    domain: 'software',
    domainLabel: 'Event Styling & Brand Web',
    type: 'Live Production Website',
    liveUrl: 'https://zahara-flora.mohamedmufassir.me/',
    displayUrl: 'zahara-flora.mohamedmufassir.me',
    title: 'Zahara Flora — Luxury Event Styling & Decor',
    seoTitle: 'Zahara Flora Wedding & Event Styling Website — Built by Mohamed Mufassir',
    seoDescription:
      'Interactive wedding, Nikah, Walima & Poruwa event styling website for Zahara Flora in Panadura, Sri Lanka with 3D floral motion and instant WhatsApp quotes.',
    keywords: [
      'Zahara Flora website',
      'wedding event styling web design Sri Lanka',
      'interactive floral hero React',
      'WhatsApp booking funnel website',
      'Mohamed Mufassir web portfolio',
    ],
    summary:
      'An editorial event styling & floral decoration website for Zahara Flora in Panadura — featuring floating 3D floral motion, curated Nikah, Walima & Poruwa packages, gallery reels, and instant WhatsApp booking.',
    stack: ['React', '3D Motion & Petals', 'Editorial Typography', 'WhatsApp Booking Funnel', 'SEO'],
    architectureOverview:
      'Designed around soft botanical gradients, expressive serif/sans typography pairing, and floating 3D petal accents that elevate luxury floral stage photography without overwhelming it. Visitors can browse styling themes, explore gallery reels, compare packages, and request a free quote directly on WhatsApp in one tap.',
    challengesAndLearnings:
      'Local event clients convert primarily on mobile via WhatsApp after viewing real stage photos. Structuring high-resolution floral gallery cards with smooth lazy-loading, strong local Panadura/Sri Lanka SEO metadata, and clear quote CTAs maximized client inquiries.',
    points: [
      'Crafted bespoke botanical visual identity with animated 3D floral hero elements and floating stage previews.',
      'Organized services across Nikah, Walima, Poruwa, engagements, homecoming, and birthday styling.',
      'Integrated instant one-tap WhatsApp quote conversion buttons throughout the navigation and hero.',
      'Engineered comprehensive local SEO meta tags, Open Graph cards, and custom subdomain deployment.',
    ],
    images: ['/images/projects/software/zahara-flora.webp'],
    repo: null,
    systemHighlight: 'High-converting botanical brand experience pairing floating 3D floral elements with curated stage galleries and one-tap WhatsApp quoting.',
    relatedSlugs: ['travel-ready-tours', 'm4r-constructions', 'darrine-mortier'],
  },
  {
    slug: 'bun-shop-website',
    category: 'software',
    subCategory: 'website',
    domain: 'software',
    domainLabel: 'Interactive POS Web Demo',
    type: 'Interactive Product Demo',
    liveUrl: 'https://bun-shop-website.vercel.app/',
    displayUrl: 'bun-shop-website.vercel.app',
    title: 'Golden Crust Bakery & Buns — POS & Inventory Suite',
    seoTitle: 'Golden Crust Bakery POS & Inventory Interactive Web Demo — Mohamed Mufassir',
    seoDescription:
      'Interactive browser-based POS and inventory suite demo for bakery & bun shops featuring morning stock batching, dine-in/takeaway orders, discounts, and LKR billing.',
    keywords: [
      'bakery POS system demo',
      'Golden Crust Bakery POS',
      'React interactive POS dashboard',
      'Sri Lanka LKR POS web app',
      'Mohamed Mufassir POS software',
    ],
    summary:
      'An interactive live web showcase of a specialized Bakery & Bun Shop Desktop POS and Inventory System — demonstrating real-time cart checkout, morning batch tracking, Dine-In / To-Go / Delivery orders, and LKR tax/discount computation.',
    stack: ['React', 'TypeScript', 'Interactive POS Engine', 'Offline SQLite Simulation', 'LKR Billing UI'],
    architectureOverview:
      'Built to let prospective retail and bakery owners test-drive a full desktop Point-of-Sale experience right inside their browser. Features category tabs (Hot Savoury, Sweet Buns, Cream & Custard, Pastries, Beverages), live stock counts, order notes, promo deductions, light/dark toggle, and instant total calculations in Sri Lankan Rupees (LKR).',
    challengesAndLearnings:
      'Cashier interfaces demand zero-hesitation ergonomics: high-contrast food photography, instant item quantity updates, table/mode selectors, and distraction-free checkout totals. Designing it as a live interactive demo lets business owners validate workflows before commissioning desktop installation.',
    points: [
      'Engineered real-time order cart with Dine-In, To-Go, and Delivery switching, item notes, and quantity controls.',
      'Simulated offline-first local SQLite cashier station flow with morning rush stock tracking and promo discounts.',
      'Designed dark and light cashier themes optimized for long counter shifts and rapid touch/mouse billing.',
      'Delivered complete interactive product preview hosted live on Vercel.',
    ],
    images: ['/images/projects/software/bun-shop-website.webp'],
    repo: null,
    systemHighlight: 'Full interactive browser POS counter demonstrating bakery morning batching, order customization, promo logic, and LKR checkout flow.',
    relatedSlugs: ['desktop-pos-system', 'study-universe-sl', 'learning-management-system'],
  },
  {
    slug: 'darrine-mortier',
    category: 'software',
    subCategory: 'website',
    domain: 'software',
    domainLabel: 'Executive NFC Web Card',
    type: '3D Digital Identity',
    liveUrl: 'https://darrine-mortier.vercel.app/',
    displayUrl: 'darrine-mortier.vercel.app',
    title: 'Darrine Mortier — Executive 3D Metal NFC Card',
    seoTitle: 'Darrine Mortier HUTCH Executive 3D NFC Digital Card — Built by Mohamed Mufassir',
    seoDescription:
      'Bespoke 3D interactive metal NFC business card and executive portfolio engineered for Darrine Mortier, Manager - Enterprise & Digital Business at Hutchison Sri Lanka.',
    keywords: [
      '3D NFC digital business card',
      'Hutchison Sri Lanka executive portfolio',
      'Darrine Mortier NFC card',
      'interactive 3D card React',
      'Mohamed Mufassir freelance',
    ],
    summary:
      'A sleek obsidian-and-amber executive digital identity and interactive 3D rotatable metal NFC business card built for Darrine Mortier, Manager - Enterprise & Digital Business at Hutchison Telecommunication Sri Lanka.',
    stack: ['React', 'Interactive 3D Metal Card', 'NFC / vCard Export', 'QR Sharing', 'Vercel'],
    architectureOverview:
      'Tailored for instant executive networking via NFC tap or QR scan. Combines an editorial monochrome executive portrait, Hutchison CK enterprise credentials, a drag-to-rotate 3D metallic NFC card, and a persistent bottom action dock for one-tap Save Contact (vCard) and QR code sharing.',
    challengesAndLearnings:
      'Executive NFC landing pages are opened predominantly on mobile seconds after a handshake — meaning sub-second first paint, tactile 3D tilt/drag feedback, and foolproof cross-platform vCard contact downloads on both iOS and Android are critical.',
    points: [
      'Engineered interactive drag-to-rotate 3D metallic NFC business card with realistic specular highlights.',
      'Implemented one-tap Save Contact vCard export and instant modal QR code sharing.',
      'Aligned brand palette precisely with HUTCH Enterprise orange & obsidian corporate aesthetics.',
      'Optimized mobile-first ergonomics for instantaneous NFC tap-to-open networking.',
    ],
    images: ['/images/projects/software/darrine-mortier.webp'],
    repo: null,
    systemHighlight: 'Tactile 3D rotatable metal NFC contact card and executive profile crafted for Hutchison Telecommunication Sri Lanka leadership.',
    relatedSlugs: ['isfar-anwardeen', 'm4r-constructions', 'zahara-flora'],
  },
  {
    slug: 'isfar-anwardeen',
    category: 'software',
    subCategory: 'website',
    domain: 'software',
    domainLabel: 'Executive Portfolio & NFC',
    type: 'Live Executive Platform',
    liveUrl: 'https://isfar-anwardeen.vercel.app/',
    displayUrl: 'isfar-anwardeen.vercel.app',
    title: 'Isfar Anwardeen — HUTCH GM Executive Portfolio',
    seoTitle: 'Isfar Anwardeen HUTCH General Manager Executive Portfolio — Mohamed Mufassir',
    seoDescription:
      'Executive leadership portfolio and flip-enabled metal NFC digital business card engineered for Isfar Anwardeen, General Manager - Enterprise & Postpaid at HUTCH.',
    keywords: [
      'Isfar Anwardeen portfolio',
      'HUTCH executive NFC card',
      'telecom leadership portfolio website',
      'digital business card Sri Lanka',
      'Mohamed Mufassir web engineer',
    ],
    summary:
      'An executive leadership showcase and flippable Metal NFC Card web platform built for Isfar Anwardeen, General Manager - Enterprise & Postpaid at Hutchison Telecommunications Lanka (25+ years of telecom leadership).',
    stack: ['React', 'Flip-able Metal NFC UI', 'vCard & QR Share', 'Enterprise Mandate Layout', 'Vercel'],
    architectureOverview:
      'Structured as a high-trust C-suite digital identity combining immediate direct communication actions (Save to Contacts, Mobile, WhatsApp, Email, General Line, Colombo office Map) alongside an interactive flip-card NFC badge, key career KPI blocks (25+ Years, SL & CA Markets, CLA Award, MBA), and dedicated mandate & career highlight sections.',
    challengesAndLearnings:
      'Presenting 25+ years of executive telecom achievements alongside immediate tap-to-connect contact utility required clean Bento-grid alignment, high contrast readability on dark obsidian grids, and zero friction across mobile and desktop screens.',
    points: [
      'Designed interactive Metal NFC Card Edition with front/back flip interaction and live NFC active indicator.',
      'Built instant multi-channel contact grid (Direct Call, WhatsApp, Email, Office Line, Google Map link, vCard & QR).',
      'Structured executive KPI cards, Enterprise Mandate spotlight, Career Highlights, and Recognition sections.',
      'Delivered complete dark/light adaptive executive platform deployed live on Vercel.',
    ],
    images: ['/images/projects/software/isfar-anwardeen.webp'],
    repo: null,
    systemHighlight: 'C-suite executive digital identity pairing an interactive flippable Metal NFC card with direct multi-channel enterprise connectivity.',
    relatedSlugs: ['darrine-mortier', 'study-universe-sl', 'bun-shop-website'],
  },
  {
    slug: 'travel-ready-tours',
    category: 'software',
    subCategory: 'website',
    domain: 'software',
    domainLabel: 'Travel & Tourism Web App',
    type: 'Tour Booking Showcase',
    liveUrl: 'https://travel-ready-tours-633j.vercel.app/',
    displayUrl: 'travel-ready-tours-633j.vercel.app',
    title: 'Travel Ready Tours — Sri Lanka Travel Platform',
    seoTitle: 'Travel Ready Tours Sri Lanka Tourism Website — Built by Mohamed Mufassir',
    seoDescription:
      'Modern tourism showcase and curated tour booking web application designed for Travel Ready Tours with destination discovery, custom itinerary planning, and inquiry flows.',
    keywords: [
      'Travel Ready Tours website',
      'Sri Lanka travel agency web app',
      'tour booking UI UX React',
      'custom itinerary web platform',
      'Mohamed Mufassir software',
    ],
    summary:
      'A destination-driven travel and tour booking web platform designed for seamless Sri Lanka holiday discovery, curated chauffeur tour packages, custom itinerary planning, and direct traveler inquiries.',
    stack: ['React', 'Responsive UI/UX', 'Tour Package Discovery', 'Custom Itinerary Flow', 'Vercel'],
    architectureOverview:
      'Built around inspiring destination visuals, clear tour package hierarchy, and a frictionless custom trip inquiry experience. Travelers can browse curated Sri Lankan routes, compare package highlights, and submit personalized travel dates and guest preferences directly to tour coordinators.',
    challengesAndLearnings:
      'International travelers research destinations heavily on mobile while comparing itineraries side-by-side. Emphasizing visual clarity, scannable day-by-day tour structures, and immediate WhatsApp/email itinerary requests creates higher booking confidence.',
    points: [
      'Designed editorial destination hero with quick trip-planning bar and curated package discovery.',
      'Structured clear tour categories for cultural, hill-country, coastal, and private chauffeur itineraries.',
      'Built responsive inquiry & custom itinerary conversion pathways optimized for international visitors.',
      'Crafted clean modern component architecture ready for ongoing tour inventory expansion.',
    ],
    images: ['/images/projects/software/travel-ready-tours.webp'],
    repo: null,
    systemHighlight: 'Editorial Sri Lanka tourism showcase and custom itinerary booking experience built for high traveler trust and quick quote conversion.',
    relatedSlugs: ['zahara-flora', 'm4r-constructions', 'study-universe-sl'],
  },
  {
    slug: 'desktop-pos-system',
    category: 'software',
    subCategory: 'system',
    domain: 'software',
    domainLabel: 'Desktop Engineering',
    type: 'Desktop POS Product',
    liveUrl: null,
    title: 'Desktop POS System (Electron.js & TypeScript)',
    seoTitle: 'Electron.js & TypeScript Desktop POS System — Mohamed Mufassir',
    seoDescription:
      'Cross-platform Electron.js, TypeScript, React, and PostgreSQL point-of-sale desktop product engineered by Mohamed Mufassir during ZILLIT Technologies internship.',
    keywords: [
      'Electron TypeScript POS system',
      'Desktop point of sale React PostgreSQL',
      'ZILLIT Technologies internship',
      'freelance desktop software developer',
      'Mohamed Mufassir POS',
    ],
    summary:
      'A cross-platform desktop point-of-sale system engineered during my ZILLIT Technologies internship — focused on offline-first billing, inventory management, and modular retail product architecture.',
    stack: ['Electron.js', 'TypeScript', 'React', 'PostgreSQL', 'IPC Architecture'],
    architectureOverview:
      'Engineered during my Software Engineering internship at ZILLIT Technologies as sole developer of a desktop Point-of-Sale product built with Electron.js, TypeScript, React, and PostgreSQL. Typed IPC channels link the React UI renderer with local hardware/database services so checkout scanning, stock updates, and billing workflows execute rapidly.',
    challengesAndLearnings:
      'Retail checkout workflows cannot stall on flaky internet or ambiguous transaction state. Building strict TypeScript data validation across Electron IPC boundaries, designing fast keyboard-driven billing ergonomics, and structuring modular inventory components delivered dependable cross-platform software aligned with an upcoming IoT retail ecosystem.',
    points: [
      'Led sole development during the ZILLIT internship as part of a wider IoT retail ecosystem direction.',
      'Built inventory tracking, barcode-ready sales checkout, and receipt flows around a desktop interface.',
      'Used Electron.js, React, and strict TypeScript IPC contracts for dependable cross-platform delivery.',
    ],
    images: [
      '/images/projects/POS/1.png',
      '/images/projects/POS/2.png',
      '/images/projects/POS/3.png',
      '/images/projects/POS/4.png',
    ],
    repo: null,
    systemHighlight: 'Cross-platform desktop application built for offline-first transactional integrity, receipt printing, and real-time inventory management.',
    relatedSlugs: ['bun-shop-website', 'learning-management-system', 'iot-smart-surveillance-system'],
  },
  {
    slug: 'learning-management-system',
    category: 'software',
    subCategory: 'system',
    domain: 'software',
    domainLabel: 'Backend Architecture',
    type: 'Spring Boot Platform',
    liveUrl: null,
    title: 'Learning Management System (Spring Boot & PostgreSQL)',
    seoTitle: 'Spring Boot & PostgreSQL Learning Management System — Mohamed Mufassir',
    seoDescription:
      'Scalable Spring Boot REST API backend for a Learning Management System featuring JWT security filters, course workflows, and relational PostgreSQL persistence.',
    keywords: [
      'Spring Boot Learning Management System',
      'Java REST API JWT PostgreSQL',
      'backend software engineer Sri Lanka',
      'freelance Java Spring Boot developer',
      'Mohamed Mufassir software',
    ],
    summary:
      'A layered Java Spring Boot backend platform providing stateless JWT authentication, role-based access control, assignment & course management APIs, and normalized PostgreSQL persistence.',
    stack: ['Spring Boot', 'Java', 'REST APIs', 'PostgreSQL', 'JWT Security'],
    architectureOverview:
      'Architected as a layered Java Spring Boot REST backend separating controller validation, transactional business services, and JPA/PostgreSQL repositories. Stateless JWT authentication secures role-based endpoints across instructors, learners, and administrators while keeping schema migrations and API contracts cleanly extensible.',
    challengesAndLearnings:
      'Structuring normalized enrollment, module progression, and role-permission boundaries without creating N+1 query bottlenecks taught practical PostgreSQL indexing and Spring Security filter-chain hygiene. Clean DTO boundaries keep frontend web and desktop consumers decoupled from internal database entity structures.',
    points: [
      'Developed secure REST APIs for JWT authentication, course workflows, and assignment management.',
      'Integrated relational PostgreSQL persistence with a clean service-repository architecture.',
      'Organized modular DTO contracts for maintainable frontend and feature growth.',
    ],
    images: [
      '/images/projects/LMS/image.png',
      '/images/projects/LMS/image-1.png',
      '/images/projects/LMS/image-2.png',
    ],
    repo: null,
    systemHighlight: 'Multi-tiered enterprise REST backend with JWT authentication, role-based access control, and PostgreSQL persistence.',
    relatedSlugs: ['study-universe-sl', 'desktop-pos-system', 'iot-smart-surveillance-system'],
  },

  /* ========================================================================
     HARDWARE, ROBOTICS, EMBEDDED & TELECOM SYSTEMS (8 Projects)
     ======================================================================== */
  {
    slug: 'avr-assembly-autonomous-car',
    category: 'hardware',
    subCategory: 'robotics',
    domain: 'robotics',
    domainLabel: 'Autonomous Robotics',
    type: 'ATmega328P • AVR ASM',
    title: 'AVR Assembly Autonomous Line-Following Car with Smart Parking',
    seoTitle: 'AVR Assembly Autonomous Line-Following Robot & Smart Parking — Mohamed Mufassir',
    seoDescription:
      'Bare-metal ATmega328P AVR Assembly autonomous robot car with 3-sensor IR line tracking, cross-line FSM state transitions, and IR parking bay detection by Mohamed Mufassir.',
    keywords: [
      'AVR assembly autonomous car',
      'ATmega328P line following robot',
      'smart parking robot AVR',
      'bare-metal embedded robotics',
      'FSM robot control',
      'Mohamed Mufassir robotics',
    ],
    summary:
      'An Arduino Uno mobile robot programmed directly in bare-metal AVR Assembly to track lines, decode single/double cross-line events via an FSM, locate an open parking bay, and park autonomously.',
    stack: ['AVR Assembly', 'ATmega328P', 'Microchip Studio', 'Hardware PWM', 'IR Sensors', 'FSM Control'],
    architectureOverview:
      'Built directly on the Arduino Uno ATmega328P microcontroller using AVR Assembly inside Microchip Studio, this autonomous mobile robot eliminates Arduino framework overhead in favor of direct I/O port register manipulation, hardware timer PWM motor speed modulation, and deterministic branching. Three front-mounted IR reflectance sensors feed binary track states into a Finite State Machine (FSM) that continuously steers dual DC drive motors along curves and straightaways.',
    challengesAndLearnings:
      'Key engineering learnings centered on debouncing single versus double cross-line intersections at varying chassis speeds so noisy sensor transitions never caused false state changes. Implementing explicit delay calibration loops, clean register allocation across ISR and main polling paths, and an IR receiver trigger for parking bay alignment produced reliable autonomous line-following, bay acquisition, and route resumption on physical hardware.',
    points: [
      'Programmed line tracking and cross-line detection logic using three IR sensors in raw AVR Assembly.',
      'Implemented parking bay detection with an IR receiver and deterministic autonomous parking routines.',
      'Used single and double cross-line events to switch between line-following, parking search, and resume modes.',
      'Validated full FSM-based behavioral autonomy on physical dual-motor robot hardware.',
    ],
    images: [
      '/images/projects/AVR-Assembly/image-1.png',
      '/images/projects/AVR-Assembly/image-2.png',
    ],
    repo: null,
    systemHighlight: 'Bare-metal ATmega328P AVR Assembly firmware with register-level PWM actuation and autonomous cross-line FSM parking routines.',
    relatedSlugs: ['pid-motor-control', 'avr-led-assembly-control', 'esp32-cam-live-streaming-car'],
  },
  {
    slug: 'esp32-cam-live-streaming-car',
    category: 'hardware',
    subCategory: 'robotics',
    domain: 'robotics',
    domainLabel: 'Robotics & IoT',
    type: 'ESP32-CAM • WiFi MJPEG',
    title: 'ESP32-CAM Remote-Controlled Car with Live Video Streaming',
    seoTitle: 'ESP32-CAM WiFi Robot Car with Live MJPEG Streaming — Mohamed Mufassir',
    seoDescription:
      'Dual-core ESP32-CAM remote-controlled vehicle serving real-time MJPEG video over WiFi alongside mobile/web drive controls, engineered by Mohamed Mufassir.',
    keywords: [
      'ESP32-CAM robot car',
      'ESP32 live video streaming car',
      'WiFi rover embedded C',
      'MJPEG camera robotics',
      'IoT telemetry vehicle',
      'Mohamed Mufassir ESP32',
    ],
    summary:
      'A wireless WiFi-controlled rover where the ESP32-CAM operates simultaneously as an access point, real-time MJPEG camera video server, and low-latency motor control bridge.',
    stack: ['ESP32-CAM', 'Embedded C', 'OV2640 Camera', 'WiFi AP', 'MJPEG Streaming', 'Web Controller'],
    architectureOverview:
      'Engineered around an ESP32-CAM microcontroller acting simultaneously as a standalone WiFi access point, HTTP MJPEG camera server, and motor control bridge. Rather than blocking directional actuation during camera frame transfers, the firmware separates HTTP video stream handlers from low-latency asynchronous command endpoints wired to the dual H-bridge motor driver stage, paired with a responsive web control surface.',
    challengesAndLearnings:
      'Running WiFi RF transmission, OV2640 frame capture, and inductive DC motor loads from a shared power rail introduces brownout resets unless supply rails are cleanly decoupled. Isolating logic power, tuning JPEG resolution and frame intervals for responsive mobile control over local WiFi, and hosting a clean browser controller flow via Vercel made live wireless driving smooth and dependable.',
    points: [
      'Built a wireless vehicle streaming live MJPEG video directly from the onboard ESP32-CAM.',
      'Developed mobile and browser-based directional drive controls synchronized with live camera telemetry.',
      'Decoupled H-bridge motor loads from 3.3V RF/logic rails to eliminate brownout resets under acceleration.',
      'Published the browser controller interface on Vercel for seamless mobile demonstrations.',
    ],
    images: ['/images/projects/esp32-cam-car/image.png'],
    repo: null,
    systemHighlight: 'Dual-core ESP32 pipeline decoupling live OV2640 MJPEG video streaming from low-latency H-bridge directional commands.',
    relatedSlugs: ['iot-smart-surveillance-system', 'avr-assembly-autonomous-car', 'pid-motor-control'],
  },
  {
    slug: 'pid-motor-control',
    category: 'hardware',
    subCategory: 'embedded',
    domain: 'embedded',
    domainLabel: 'Control Systems',
    type: 'Raspberry Pi • PID Loop',
    title: 'PID-Based DC Motor Speed Control System',
    seoTitle: 'PID Motor Control Project (Raspberry Pi & Encoder) — Mohamed Mufassir',
    seoDescription:
      'Real-time closed-loop PID DC motor speed control system built on Raspberry Pi with rotary encoder feedback and Python live RPM telemetry GUI by Mohamed Mufassir.',
    keywords: [
      'PID motor control',
      'PID DC motor speed control',
      'Raspberry Pi PID controller',
      'encoder RPM feedback',
      'closed-loop control systems',
      'Mohamed Mufassir PID',
    ],
    summary:
      'A Raspberry Pi real-time closed-loop DC motor speed regulator combining optical rotary encoder RPM feedback, live Kp/Ki/Kd gain tuning, and a custom Python step-response telemetry dashboard.',
    stack: ['Raspberry Pi', 'Python', 'PID Control', 'Rotary Encoder', 'PWM Actuation', 'Live Telemetry GUI'],
    architectureOverview:
      'Designed as a real-time closed-loop speed controller on Raspberry Pi combining optical rotary encoder feedback with a Python proportional-integral-derivative (PID) control loop and PWM power actuation. Hardware quadrature/pulse interrupts continuously sample shaft RPM against target setpoints, computing proportional error, bounded integral accumulation, and filtered derivative response alongside a custom desktop telemetry GUI.',
    challengesAndLearnings:
      'Practical PID tuning highlighted how PWM deadbands, mechanical load friction, and derivative kick on abrupt setpoint jumps affect steady-state error and overshoot. Implementing live interactive Kp, Ki, and Kd gain adjustments alongside real-time step-response RPM plotting accelerated tuning iteration and clarified real-world sampling interval trade-offs in closed-loop robotics actuation.',
    points: [
      'Engineered real-time closed-loop PID speed regulation with anti-windup integral clamping.',
      'Integrated optical encoder interrupt sampling for accurate shaft RPM measurement under varying loads.',
      'Built a custom Python desktop GUI plotting live setpoint vs measured RPM step responses.',
      'Validated rapid settling time and minimal steady-state drift across dynamic load changes.',
    ],
    images: [
      '/images/projects/PID/PID-1.png',
      '/images/projects/PID/PID-2.png',
      '/images/projects/PID/PID-3.png',
    ],
    repo: null,
    systemHighlight: 'Real-time closed-loop speed regulation with high-resolution rotary encoder feedback and interactive Python step-response telemetry.',
    relatedSlugs: ['avr-assembly-autonomous-car', 'pcb-digital-systems-prototyping', 'telecommunication-signal-analysis'],
  },
  {
    slug: 'iot-smart-surveillance-system',
    category: 'hardware',
    subCategory: 'embedded',
    domain: 'embedded',
    domainLabel: 'Embedded IoT Security',
    type: 'ESP32 • Telegram Cloud',
    title: 'IoT Smart Surveillance and Access Control System',
    seoTitle: 'IoT Smart Surveillance & Telegram Access Control (ESP32) — Mohamed Mufassir',
    seoDescription:
      'ESP32 edge surveillance and remote access control workflow featuring intrusion photo capture, UART/I2C interfacing, and Telegram Bot lock commands by Mohamed Mufassir.',
    keywords: [
      'IoT smart surveillance system',
      'ESP32 Telegram access control',
      'embedded security system',
      'UART I2C ESP32 project',
      'freelance IoT developer Sri Lanka',
      'Mohamed Mufassir IoT',
    ],
    summary:
      'An ESP32 edge security and remote access controller featuring motion-triggered camera snapshots, encrypted Telegram Bot intrusion alerts, UART/I2C sensor buses, and remote solenoid door locking.',
    stack: ['ESP32', 'Embedded C', 'Camera Module', 'Telegram Bot API', 'UART / I2C', 'Solenoid Relay'],
    architectureOverview:
      'Built on ESP32 firmware connecting motion and presence triggers directly to camera frame capture, encrypted HTTPS Telegram Bot messaging, and remote door lock actuation. Local peripheral buses over UART and I2C coordinate sensor polling and electromechanical relay driving while maintaining non-blocking cloud command polling for instant lock and unlock overrides.',
    challengesAndLearnings:
      'Managing TLS heap fragmentation during multipart camera image uploads on constrained microcontroller RAM was the core engineering constraint. Carefully sequencing buffer lifetimes, debouncing sensor triggers to stop alert storms, and validating remote Telegram sender chat IDs before actuating physical lock relays built strong production instincts for secure edge IoT engineering.',
    points: [
      'Engineered edge motion-triggered photo capture with instant HTTPS Telegram Bot alerts.',
      'Implemented authenticated remote lock/unlock commands actuating physical solenoid door hardware.',
      'Integrated UART and I2C peripheral communication buses across sensor and actuator modules.',
      'Eliminated TLS memory crashes through disciplined buffer lifecycle and trigger debouncing.',
    ],
    images: ['/images/projects/Surveillance-System/image.png'],
    repo: null,
    systemHighlight: 'Edge-triggered ESP32 camera surveillance paired with authenticated Telegram cloud commands and electromechanical solenoid locking.',
    relatedSlugs: ['esp32-cam-live-streaming-car', 'pcb-digital-systems-prototyping', 'pid-motor-control'],
  },
  {
    slug: 'fsm-sequence-detector',
    category: 'hardware',
    subCategory: 'systems',
    domain: 'systems',
    domainLabel: 'Digital Logic Hardware',
    type: 'LFSR • PISO • FSM',
    title: 'FSM-Based Sequence Detector',
    seoTitle: 'FSM Sequence Detector with LFSR & PISO Shift Register — Mohamed Mufassir',
    seoDescription:
      'Clock-synchronized digital logic design integrating XOR-feedback LFSR pseudo-random sequence generation, PISO serialization, and Finite State Machine pattern detection.',
    keywords: [
      'FSM sequence detector',
      'LFSR XOR feedback logic',
      'PISO shift register',
      'digital systems design',
      'synchronous finite state machine',
      'Mohamed Mufassir',
    ],
    summary:
      'A synchronous multi-stage digital hardware circuit uniting an XOR-feedback LFSR pseudo-random generator, a PISO shift register serializer, and a clocked Finite State Machine bit-pattern detector.',
    stack: ['FSM Design', 'XOR Feedback LFSR', 'PISO Shift Register', 'Clocked Digital Logic'],
    architectureOverview:
      'Implemented as a multi-stage synchronous digital hardware architecture composed of an XOR-feedback Linear Feedback Shift Register (LFSR) pattern source, a Parallel-In Serial-Out (PISO) shift register stage, and a clocked Finite State Machine (FSM) detector. A shared global clock domain drives state transitions cleanly across flip-flops so bitstreams match deterministically.',
    challengesAndLearnings:
      'Debugging setup/hold timing alignment between the PISO load pulse and the first valid serialized bitstream edge ensured no off-by-one bit slips reached the state detector. Deriving minimal state transition tables and verifying overlapping versus non-overlapping bit sequences reinforced hardware timing fundamentals critical for ASIC/FPGA and bare-metal bus protocols.',
    points: [
      'Designed an XOR-feedback LFSR pseudo-random bitstream generator from discrete clocked flip-flops.',
      'Serialized parallel words cleanly using a synchronized PISO shift register stage.',
      'Derived minimal FSM state transition logic to detect target serial bit patterns deterministically.',
      'Verified clean clock-edge timing alignment without bit-slip hazards across all stages.',
    ],
    images: [
      '/images/projects/FSM-Sequence-detector/1.png',
      '/images/projects/FSM-Sequence-detector/2.png',
      '/images/projects/FSM-Sequence-detector/3.png',
    ],
    repo: null,
    systemHighlight: 'Clock-synchronized sequential digital hardware uniting LFSR pseudo-random generation, PISO serialization, and FSM bit detection.',
    relatedSlugs: ['pcb-digital-systems-prototyping', 'avr-assembly-autonomous-car', 'telecommunication-signal-analysis'],
  },
  {
    slug: 'pcb-digital-systems-prototyping',
    category: 'hardware',
    subCategory: 'embedded',
    domain: 'embedded',
    domainLabel: 'Electronics & PCB',
    type: 'Schematic & Bring-Up',
    title: 'PCB and Digital Systems Prototyping',
    seoTitle: 'PCB Design, Schematic Capture & Hardware Prototyping — Mohamed Mufassir',
    seoDescription:
      'End-to-end electronics prototyping workflows covering schematic capture, circuit simulation, PCB layout considerations, and oscilloscope validation by Mohamed Mufassir.',
    keywords: [
      'PCB prototyping Sri Lanka',
      'embedded hardware design',
      'digital systems circuit debugging',
      'freelance electronics engineer',
      'Mohamed Mufassir PCB',
    ],
    summary:
      'Hands-on electronics engineering spanning schematic capture, circuit simulation, copper trace & ground-plane PCB layout practices, and systematic bench oscilloscope hardware debugging.',
    stack: ['PCB Layout', 'Schematic Capture', 'Digital Logic', 'Circuit Simulation', 'Oscilloscope Debug'],
    architectureOverview:
      'Hardware engineering workflows bridging circuit schematic capture, digital logic simulation, copper trace/power plane PCB layout, and physical bench testing. Incorporates decoupling capacitance placement, clean digital/power ground separation, logic probe checks, and iterative fault isolation before committing revisions to copper fabrication.',
    challengesAndLearnings:
      'Bridging clean idealized schematics with physical hardware noise teaches how breadboard parasitics, voltage drop across motor traces, and missing pull-ups show up only under oscilloscope probes. Integrating test headers and diagnostic checkpoints from day one dramatically speeds up embedded bring-up and reliability.',
    points: [
      'Designed and simulated schematic topologies prior to physical breadboard and PCB bring-up.',
      'Applied proper decoupling, ground-return planning, and trace sizing for reliable hardware operation.',
      'Embedded diagnostic probe headers to accelerate oscilloscope fault isolation on live prototypes.',
    ],
    images: [
      '/images/projects/PCB-and-Digital-Systems/1.png',
      '/images/projects/PCB-and-Digital-Systems/2.png',
      '/images/projects/PCB-and-Digital-Systems/3.png',
      '/images/projects/PCB-and-Digital-Systems/image.png',
    ],
    repo: null,
    systemHighlight: 'End-to-end electronics workflow spanning schematic capture, digital logic simulation, PCB layout planning, and bench oscilloscope verification.',
    relatedSlugs: ['fsm-sequence-detector', 'pid-motor-control', 'avr-assembly-autonomous-car'],
  },
  {
    slug: 'avr-led-assembly-control',
    category: 'hardware',
    subCategory: 'embedded',
    domain: 'embedded',
    domainLabel: 'Bare-Metal Firmware',
    type: 'ATmega Register ASM',
    title: 'AVR LED Control Using Assembly',
    seoTitle: 'Bare-Metal AVR Assembly LED & Register Timing Control — Mohamed Mufassir',
    seoDescription:
      'Register-level AVR Assembly firmware controlling ATmega digital output ports, cycle-counted instruction timing loops, and bitwise masking by Mohamed Mufassir.',
    keywords: [
      'AVR assembly LED control',
      'ATmega register programming',
      'embedded assembly firmware',
      'microcontroller instruction timing',
      'Mohamed Mufassir AVR',
    ],
    summary:
      'Pure register-level AVR Assembly firmware targeting ATmega Data Direction and Output registers with exact machine-cycle countdown timing loops and zero C runtime overhead.',
    stack: ['AVR Assembly', 'ATmega DDRx / PORTx', 'Instruction Timing', 'Bitwise Masking'],
    architectureOverview:
      'Written directly in AVR instruction mnemonics targeting ATmega Data Direction (`DDRx`) and Output (`PORTx`) registers without C runtime libraries or abstraction macros. Nested general-purpose register countdown loops precisely regulate clock cycle execution for deterministic visual sequencing and bitwise state toggling across digital pins.',
    challengesAndLearnings:
      'Calculating exact machine-cycle execution budgets across branch instructions built foundational clarity about how high-level embedded C compiles down to silicon. That low-level register comfort directly unlocked later complex bare-metal builds such as my autonomous AVR assembly line-following and smart parking car.',
    points: [
      'Manipulated ATmega DDRx and PORTx hardware registers directly using pure AVR mnemonics.',
      'Calculated exact clock-cycle delay budgets across nested register loops and branch instructions.',
      'Built low-level debugging discipline that directly powered my autonomous AVR robot firmware.',
    ],
    images: [
      '/images/projects/LED-Blink/1.jpeg',
      '/images/projects/LED-Blink/2.jpeg',
    ],
    repo: null,
    systemHighlight: 'Direct ATmega port register manipulation with exact cycle-counted assembly timing loops and zero runtime abstraction.',
    relatedSlugs: ['avr-assembly-autonomous-car', 'pcb-digital-systems-prototyping', 'fsm-sequence-detector'],
  },
  {
    slug: 'telecommunication-signal-analysis',
    category: 'hardware',
    subCategory: 'systems',
    domain: 'systems',
    domainLabel: 'Optical Telecom & DSP',
    type: 'Signal & Link Analysis',
    title: 'Telecommunication & Signal Analysis Research',
    seoTitle: 'Optical Fiber Telecom & Signal Processing Research — Mohamed Mufassir',
    seoDescription:
      'Analytical modeling and simulation of optical fiber attenuation, dispersion, LTI impulse convolution, and digital modulation by Mohamed Mufassir.',
    keywords: [
      'optical fiber telecommunications',
      'signal processing LTI convolution',
      'fiber optic network infrastructure',
      'telecommunication engineering Sri Lanka',
      'Mohamed Mufassir telecom',
    ],
    summary:
      'Analytical modeling and simulation bridging discrete-time LTI signal convolution, digital modulation BER analysis, and real-world optical fiber attenuation & link budgeting.',
    stack: ['Fiber Optics', 'Signal Processing', 'LTI Convolution', 'BER & Modulation', 'Link Budgets'],
    architectureOverview:
      'Analytical engineering and simulation studies examining discrete-time LTI system behavior, convolution and impulse response characterization, digital modulation schemes, and optical fiber link budgeting. Directly connects mathematical signal integrity theory to real-world fiber rollout feasibility, splicing standards, and attenuation limits.',
    challengesAndLearnings:
      'Seeing attenuation curves, dispersion budgets, and SNR margins alongside real-world telecom field rollout during my Fiber Project Management internship connected classroom DSP theory directly to field infrastructure engineering—demonstrating how clean signal analysis prevents costly link failures.',
    points: [
      'Modeled optical fiber attenuation, dispersion constraints, and BER performance across modulation schemes.',
      'Analyzed discrete-time LTI system impulse responses and signal convolution mathematically.',
      'Connected academic DSP theory directly to field optical network rollout and splicing tolerances.',
    ],
    images: [
      '/images/projects/telecommunication/image.png',
      '/images/projects/Signal-and-system/image.png',
      '/images/projects/cache-design/image.png',
    ],
    repo: null,
    systemHighlight: 'Analytical modeling of optical fiber attenuation, dispersion limits, LTI convolution, and digital modulation bit-error-rate curves.',
    relatedSlugs: ['pid-motor-control', 'fsm-sequence-detector', 'esp32-cam-live-streaming-car'],
  },
]

export const experiences = [
  {
    category: 'Telecommunications',
    role: 'Intern - Fiber Project Management',
    company: 'Telecom Infrastructure',
    period: '2026 — Present',
    summary:
      'Hands-on involvement in optical fiber infrastructure planning, route feasibility analysis, and telecommunication network rollout.',
    points: [
      'Assisting in optical fiber rollout planning, site survey analysis, and project execution tracking.',
      'Coordinating field milestones, resource allocation, and telecommunications infrastructure reporting.',
      'Deepening practical knowledge in optical transmission networks, splicing standards, and telecom lifecycle management.',
    ],
  },
  {
    category: 'Venture & Leadership',
    role: 'Co-Founder & Tech Lead',
    company: 'TechTitude Labs',
    period: '2024 — Present',
    summary:
      'Co-founded TechTitude Labs to innovate, prototype, and build production-grade embedded hardware, robotics systems, and enterprise software.',
    points: [
      'Leading R&D for autonomous robotics, IoT hardware prototypes, and embedded control systems.',
      'Directing end-to-end product architecture from schematic and firmware development to client deployment.',
      'Conducting technical workshops and mentoring students in embedded C, microcontroller programming, and robotics.',
    ],
  },
  {
    category: 'Software Engineering',
    role: 'Software Engineering Intern',
    company: 'ZILLIT Technologies',
    period: 'Nov 2025 — Feb 2026',
    summary:
      'Startup internship experience across cross-platform desktop application engineering, enterprise front-end systems, and production architecture.',
    points: [
      'Led sole development of a cross-platform POS desktop application using Electron.js and TypeScript.',
      'Built front-end features for an enterprise financial management system using Vue.js with a Spring Boot backend.',
      'Worked with React, TypeScript, Vue.js, Electron.js, PostgreSQL, and Docker.',
    ],
  },
  {
    category: 'Freelance',
    role: 'Freelance Full-Stack & Web Developer',
    company: 'Self-Employed',
    period: '2024 — Present',
    summary:
      'Designed and shipped live business websites, 3D visualizers, EdTech platforms, and executive NFC digital cards for local and international clients.',
    points: [
      'Shipped live web platforms for Study Universe SL, M4R Constructions, Zahara Flora, HUTCH executives, and retail POS demos.',
      'Handled complete project lifecycle from UI/UX architecture and responsive coding to custom domain & Vercel deployment.',
    ],
  },
]

// For backwards compatibility
export const experience = experiences[2]
export const freelanceExperience = experiences[3]

export const education = {
  degree: 'BSc (Hons) in Computer Systems Engineering',
  school: 'Sri Lanka Institute of Information Technology (SLIIT)',
  period: 'Nov 2023 — Expected Nov 2027',
}

export const educationMilestones = [
  {
    period: '2023 — 2027 (Expected)',
    title: 'BSc (Hons) in Computer Systems Engineering',
    institution: 'SLIIT — Sri Lanka Institute of Information Technology',
    detail:
      'Focused on Embedded Systems, Microprocessor Architecture (AVR), Digital Logic & FSM Design, Control Systems (PID), Operating Systems, and Telecommunications.',
  },
  {
    period: '2024 — Present',
    title: 'Co-Founder & Hardware-Software R&D Lead',
    institution: 'TechTitude Labs',
    detail:
      'Directing applied prototypes uniting embedded microcontrollers, ESP32 IoT devices, autonomous robotics, and modern commercial web/desktop platforms.',
  },
  {
    period: 'Ongoing',
    title: 'Hands-On Engineering & Live Product Shipping',
    institution: '17+ Engineered Systems & Live Deployments',
    detail:
      'Continuous bench validation with oscilloscopes, encoders, and microcontrollers paired with real-world client software deployments.',
  },
]

export const interestAreas = [
  'Embedded Systems & Firmware',
  'Robotics & Autonomous Control',
  'IoT & Connected Edge Devices',
  'Full-Stack & Interactive 3D Web',
  'Optical Fiber & Telecommunications',
  'Digital Systems & PCB Prototyping',
]

export const inquiryTopics = [
  'Software & Website',
  'Hardware & Embedded',
  'IoT System',
  'Robotics Prototype',
  'Career / Opportunity',
]

export const freelanceTracks = [
  {
    num: '01',
    slug: 'software-engineering',
    topic: 'Software & Website',
    badge: 'WEB & DESKTOP',
    title: 'Custom Software & Web Platforms',
    description:
      'High-converting business websites, interactive 3D brand experiences, executive NFC cards, Electron.js desktop POS systems, and Spring Boot REST backends.',
    deliverables: [
      'Custom React / TypeScript websites, 3D showcases & booking platforms',
      'Cross-platform Electron.js desktop software & offline-first POS suites',
      'Executive NFC digital business cards & Java Spring Boot / PostgreSQL APIs',
    ],
    relatedSlugs: ['study-universe-sl', 'm4r-constructions', 'bun-shop-website', 'desktop-pos-system'],
  },
  {
    num: '02',
    slug: 'embedded-systems-firmware',
    topic: 'Hardware & Embedded',
    badge: 'BARE-METAL & PCB',
    title: 'Hardware & Embedded Firmware',
    description:
      'Register-level Embedded C & AVR Assembly firmware, UART/SPI/I2C sensor integration, schematic capture, PCB layout planning, and bench oscilloscope validation.',
    deliverables: [
      'Bare-metal ATmega / AVR Assembly & deterministic Embedded C firmware',
      'Interrupt-driven timer PWM & digital sensor signal conditioning',
      'Schematic capture, circuit simulation & physical PCB bring-up testing',
    ],
    relatedSlugs: ['avr-assembly-autonomous-car', 'avr-led-assembly-control', 'pcb-digital-systems-prototyping'],
  },
  {
    num: '03',
    slug: 'iot-connected-edge',
    topic: 'IoT System',
    badge: 'CONNECTED EDGE',
    title: 'IoT & Smart Automation Systems',
    description:
      'ESP32 & ESP32-CAM connected devices, live MJPEG video streaming, automated Telegram/cloud alert workflows, remote lock actuation, and telemetry dashboards.',
    deliverables: [
      'ESP32 / ESP32-CAM WiFi telemetry, remote actuation & MJPEG live streaming',
      'Encrypted Telegram / cloud bot alerts & mobile control interfaces',
      'End-to-end hardware sensor node + cloud/web monitoring dashboard builds',
    ],
    relatedSlugs: ['iot-smart-surveillance-system', 'esp32-cam-live-streaming-car'],
  },
  {
    num: '04',
    slug: 'autonomous-robotics-control',
    topic: 'Robotics Prototype',
    badge: 'CONTROL & R&D',
    title: 'Autonomous Robotics & Control',
    description:
      'Closed-loop PID motor speed regulation, rotary encoder feedback, IR multi-sensor fusion, FSM autonomous navigation, and custom R&D robot prototypes.',
    deliverables: [
      'Closed-loop PID motor controllers with optical rotary encoder feedback',
      'Finite State Machine (FSM) autonomous line tracking & smart navigation',
      'Python live telemetry & real-time Kp/Ki/Kd gain-tuning dashboards',
    ],
    relatedSlugs: ['pid-motor-control', 'avr-assembly-autonomous-car', 'esp32-cam-live-streaming-car'],
  },
]

export const opportunityCards = [
  {
    num: '01',
    tag: 'CAREER & R&D',
    title: 'Engineering Internships & Junior R&D Roles',
    status: 'Actively Open',
    description:
      'Open to high-impact roles in Embedded Systems, Robotics, IoT Engineering, Telecommunications, or Full-Stack Software Engineering (Sri Lanka or Remote).',
    ctaTopic: 'Career / Opportunity',
  },
  {
    num: '02',
    tag: 'CLIENT BUILDS',
    title: 'Custom Freelance Software, Websites & POS',
    status: 'Booking Now',
    description:
      'End-to-end design, development, and deployment for startups, executives, and businesses needing modern websites, 3D showcases, NFC profiles, or custom POS apps.',
    ctaTopic: 'Software & Website',
  },
  {
    num: '03',
    tag: 'HARDWARE + IOT',
    title: 'Custom Hardware, IoT & Robotics Prototyping',
    status: 'Available via TechTitude Labs',
    description:
      'Commission bespoke ESP32 IoT devices, AVR/Raspberry Pi embedded controllers, closed-loop robotics builds, or proof-of-concept hardware-software MVPs.',
    ctaTopic: 'IoT System',
  },
  {
    num: '04',
    tag: 'COMMUNITY & TECH',
    title: 'Technical Workshops, Mentoring & Collaborations',
    status: 'Open Invitation',
    description:
      'Available for university workshops, robotics hackathons, startup technical consulting, and cross-disciplinary hardware-software research partnerships.',
    ctaTopic: 'Career / Opportunity',
  },
]

export const roboticsLearnings = [
  {
    id: '01',
    title: 'Bare-Metal Register Timing & Finite State Machine Autonomy',
    focus: 'ATmega328P • AVR Assembly • IR Line & Parking FSM',
    summary:
      'Programming robotics directly in AVR Assembly strips away timer abstractions and forces exact cycle-level accountability. Structuring driving behavior as an explicit Finite State Machine prevents erratic mode switches at line intersections.',
    takeaways: [
      'Debounce single and double cross-line IR array transitions cleanly before switching states.',
      'Separate fast PWM motor drive loops from sensor polling logic to eliminate jerky turns.',
      'Explicit register preservation inside assembly subroutines prevents silent hardware lockups.',
    ],
    projectSlugs: ['avr-assembly-autonomous-car', 'avr-led-assembly-control'],
  },
  {
    id: '02',
    title: 'Closed-Loop PID Motor Speed Control & Live Telemetry',
    focus: 'Raspberry Pi • Quadrature/Optical Encoder • Python GUI',
    summary:
      'Open-loop PWM duty cycles collapse under changing mechanical torque and battery sag. Closing the loop with optical rotary encoder RPM sampling and a live gain-tuning plot reveals overshoot, integral windup, and steady-state drift immediately.',
    takeaways: [
      'Clamp integral accumulation carefully (anti-windup) so startup stalls do not overshoot target RPM.',
      'Measure and filter encoder pulses at consistent sample periods before computing derivative slope.',
      'Plot live setpoint vs measured RPM curves to verify Kp, Ki, and Kd response empirically.',
    ],
    projectSlugs: ['pid-motor-control', 'pcb-digital-systems-prototyping'],
  },
  {
    id: '03',
    title: 'Dual-Core ESP32-CAM Video Streaming & Power Integrity',
    focus: 'ESP32-CAM • Embedded C • WiFi MJPEG • Edge IoT',
    summary:
      'Streaming MJPEG camera frames over WiFi while driving DC motors or running TLS encryption stresses microcontroller RAM and power rails. Clean rail decoupling and decoupled frame/control loops keep latency crisp.',
    takeaways: [
      'Isolate inductive H-bridge motor noise from 3.3V logic/RF power rails to avoid brownout resets.',
      'Separate live HTTP MJPEG frame serving from lightweight directional motor endpoints.',
      'Verify remote lock/actuation sender identity and bound buffer lifetimes during TLS alerts.',
    ],
    projectSlugs: ['esp32-cam-live-streaming-car', 'iot-smart-surveillance-system'],
  },
  {
    id: '04',
    title: 'Synchronous Digital Logic & Optical Network Foundations',
    focus: 'LFSR / PISO / FSM • Fiber Optics • Signal Integrity',
    summary:
      'Reliable embedded and robotics hardware sits on clean digital timing and physical transmission physics—from clock-synchronized shift registers up to optical fiber attenuation budgets.',
    takeaways: [
      'Align PISO serialization load pulses cleanly with system clock edges so downstream FSMs stay deterministic.',
      'Account for optical attenuation, splicing budgets, and LTI impulse response in communication links.',
      'Embed oscilloscope probe points and logic simulation checks early in hardware bring-up.',
    ],
    projectSlugs: ['fsm-sequence-detector', 'telecommunication-signal-analysis', 'pcb-digital-systems-prototyping'],
  },
]

export const freelanceFaqs = [
  {
    question: 'What custom engineering services does Mohamed Mufassir provide?',
    answer:
      'I build end-to-end systems across Software & Websites (React, TypeScript, Interactive 3D web apps, executive NFC profiles, Electron.js desktop POS, Spring Boot APIs), IoT & Smart Automation (ESP32/ESP32-CAM, cloud/Telegram bots), Embedded Hardware (Embedded C, AVR Assembly, PCB prototyping), and Autonomous Robotics (PID control, sensor fusion, FSM prototypes).',
  },
  {
    question: 'Do you take remote projects as well as clients in Sri Lanka?',
    answer:
      'Yes. I collaborate with startups, executives, businesses, and engineering teams both across Sri Lanka and remotely worldwide, covering architecture planning, UI/UX design, firmware/software implementation, testing, and live deployment.',
  },
  {
    question: 'Can you deliver complete hardware + software systems together?',
    answer:
      'Yes. Combining my SLIIT Computer Systems Engineering foundation, ZILLIT Technologies desktop software experience, and TechTitude Labs R&D, I build both the microcontroller/IoT hardware side and the accompanying web or desktop control dashboard.',
  },
  {
    question: 'What opportunities are you currently open to?',
    answer:
      'I am actively open to custom freelance builds (Software, Hardware & IoT), engineering internships or R&D roles in embedded systems/robotics/telecom/software, startup co-development, and technical workshops.',
  },
  {
    question: 'How can I contact you directly with a brief or opportunity?',
    answer:
      'Reach me directly via email at mufassirriswan@gmail.com or via phone/WhatsApp at +94 77 423 3426 or +94 71 423 3425.',
  },
]

export const resumeLink = {
  label: 'Download Technical CV',
  href: '/resume/Mufassir_CV.pdf',
}

export const contactLinks = [
  {
    label: 'Email',
    value: 'mufassirriswan@gmail.com',
    note: 'Primary channel for custom services, freelance briefs, and career opportunities.',
    href: 'mailto:mufassirriswan@gmail.com',
    action: 'Send an email',
    copyable: true,
  },
  {
    label: 'Phone / WhatsApp 1',
    value: '+94 77 423 3426',
    rawValue: '+94774233426',
    note: 'Direct mobile line & WhatsApp for project discussions and consultations.',
    href: 'tel:+94774233426',
    whatsapp: 'https://wa.me/94774233426',
    action: 'Call +94 77 423 3426',
    copyable: true,
  },
  {
    label: 'Phone / WhatsApp 2',
    value: '+94 71 423 3425',
    rawValue: '+94714233425',
    note: 'Alternate direct contact line for freelance collaborations and inquiries.',
    href: 'tel:+94714233425',
    whatsapp: 'https://wa.me/94714233425',
    action: 'Call +94 71 423 3425',
    copyable: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/mohamedmufassir',
    note: 'Connect for career opportunities, industry updates, and engineering milestones.',
    href: 'https://www.linkedin.com/in/mohamedmufassir',
    action: 'Open LinkedIn',
  },
  {
    label: 'GitHub',
    value: 'github.com/M-Mufassir',
    note: 'Explore repositories, microcontroller firmware, and production software builds.',
    href: 'https://github.com/M-Mufassir/',
    action: 'Open GitHub',
  },
]
