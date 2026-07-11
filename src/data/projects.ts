import { Project } from '@/types/project';

export const projects: Project[] = [
  {
    id: 'tripledger',
    title: 'TripLedger',
    tagline: 'Group Trip Expense & Bill-Splitting App',
    description: 'An iOS expense-management app for group trips, featuring bill splitting, debt/settlement tracking, and friend & trip management. Built with SwiftUI and MVVM architecture, integrating Firebase for Email/Password authentication, Firestore for trips, expenses, users & settlements, and Storage for receipt images & profile media, with offline-state handling via network monitoring. Includes an AI-assisted receipt-scanning pipeline combining Vision framework OCR (with perspective correction and image preprocessing) and OpenAI GPT-based parsing to auto-extract itemized receipt data into structured, splittable bill items, plus PDFKit-based trip financial report generation.',
    role: 'iOS Developer',
    timeline: 'In Development',
    category: 'ios',
    featured: true,
    status: 'development',
    statusLabel: 'In Development',
    thumbnail: '/images/projects/tripledger-1.png',
    images: ['/images/projects/tripledger-1.png'],
    keyFeatures: [
      'Bill splitting with debt & settlement tracking',
      'Friend and trip management',
      'Firebase Authentication, Firestore & Storage integration',
      'Offline-state handling via network monitoring',
      'AI-assisted receipt scanning with Vision OCR + perspective correction',
      'OpenAI GPT-based parsing into structured, splittable bill items',
      'PDFKit-based trip financial report generation'
    ],
    techStack: ['SwiftUI', 'MVVM', 'Firebase', 'Firestore', 'Vision Framework', 'OpenAI API', 'PDFKit'],
    challenges: 'Combining Vision framework OCR with OpenAI GPT-based parsing to reliably turn messy, real-world receipt photos into structured, splittable bill items, while keeping the app usable offline via network monitoring.',
    links: {
      github: 'https://github.com/Ayass23/TripLedger-Ios'
    }
  },
  {
    id: 'bahasaku',
    title: 'Bahasaku',
    tagline: 'Indonesian Sign Language Learning App (UI/UX Design)',
    description: 'End-to-end UI/UX design for Bahasaku, a mobile learning app for Indonesian Sign Language, designed in Figma as part of an equal-responsibility 2-person design team. Includes an Interactive Sign Language Learning module with tiered learning materials, demonstration videos, movement animations, hands-on practice, and a quiz for each topic, an AI Pronunciation Training flow (voice recording, speech recognition, pronunciation scoring, and feedback with repeat practice), and a Personalized Learning Progress system with progress tracker, daily streak, achievement badges, learning statistics, and personalized recommendations.',
    role: 'UI/UX Designer',
    timeline: 'Design Project - 2-person team',
    category: 'ios',
    featured: true,
    status: 'completed',
    statusLabel: 'Design Complete',
    thumbnail: '/images/projects/bahasaku-1.png',
    images: ['/images/projects/bahasaku-1.png'],
    keyFeatures: [
      'Interactive Sign Language Learning module with tiered materials',
      'Demonstration videos and movement animations',
      'Hands-on practice and quizzes per topic',
      'AI Pronunciation Training flow with speech recognition & scoring',
      'Personalized Learning Progress system with streaks & badges',
      'Learning statistics and personalized recommendations'
    ],
    techStack: ['Figma'],
    impact: 'Designed to make Indonesian Sign Language learning more accessible and engaging through tiered content, AI-assisted pronunciation feedback, and motivation systems like streaks and achievement badges.',
    links: {
      demo: 'https://www.figma.com/proto/qfrJ22SezZQ5iAxSbhmWEK/Bahasaku---Learn-Sign-Language-App?node-id=340-3163&viewport=211%2C10%2C0.22&t=FNVMKbCIhtP1o9OB-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=340%3A3001&show-proto-sidebar=1&page-id=340%3A2365'
    }
  },
  {
    id: 'rahayu',
    title: 'Rahayu',
    tagline: 'Nutrition & Health Management for ITP Patients',
    description: 'An iOS health app designed specifically for ITP (Idiopathic Thrombocytopenic Purpura) patients featuring personalized meal planning, nutrition tracking, and symptom monitoring. Built with SwiftUI and MVVM architecture, the app includes Firebase integration for authentication (Email/Google/Apple Sign-In), Firestore for user data & recipes, and Storage for media. Features a comprehensive data visualization dashboard using Swift Charts for real-time calorie and nutrient tracking with progress indicators.',
    role: 'iOS Developer',
    timeline: 'Published on App Store',
    category: 'ios',
    featured: true,
    status: 'published',
    statusLabel: 'App Store Published',
    thumbnail: '/images/projects/rahayu-1.png',
    images: ['/images/projects/rahayu-1.png', '/images/projects/rahayu-2.png', '/images/projects/rahayu-3.png', '/images/projects/rahayu-4.png'],
    keyFeatures: [
      'Personalized meal planning for ITP patients',
      'Nutrition and calorie tracking',
      'Symptom monitoring dashboard',
      'Real-time data visualization with Swift Charts',
      'Multi-platform authentication (Email/Google/Apple)',
      'Recipe management with Firestore'
    ],
    techStack: ['SwiftUI', 'Firebase Authentication', 'Firestore'],
    impact: 'Empowering ITP patients to manage their nutrition and health effectively through personalized meal planning and real-time health tracking.',
    links: {
      appStore: 'https://apps.apple.com/id/app/rahayu/id6756277040'
    }
  },
  {
    id: 'paddy',
    title: 'Paddy',
    tagline: 'Menstrual Health Education for Teenage Girls',
    description: 'A menstrual health education app designed for teenage girls, particularly targeting those from rural areas who lack access to proper information about menstruation and hygiene. The app provides age-appropriate educational content tailored to adolescent understanding. Finalist in UNICEF\'s 8th Global Competition on Design for Future Education 2025.',
    role: 'iOS Developer',
    timeline: 'UNICEF Global Competition 2025',
    category: 'ios',
    featured: true,
    status: 'competing',
    statusLabel: 'UNICEF Global Competition',
    thumbnail: '/images/projects/paddy-1.png',
    images: ['/images/projects/paddy-1.png'],
    keyFeatures: [
      'Age-appropriate educational content for adolescents',
      'Period tracking functionality',
      'Menstrual hygiene information',
      'Offline-first design for rural areas',
      'Cultural sensitivity considerations'
    ],
    techStack: ['SwiftUI', 'HealthKit'],
    impact: 'Addressing education gap for teenage girls in rural areas with limited access to menstrual health information. Designed with cultural sensitivity and accessibility as core principles.',
    links: {
      appStore: 'https://apps.apple.com/id/app/paddy-period-pads-tracker/id6751577438'
    }
  },
  {
    id: 'moodz',
    title: 'Moodz - AI Music Recommender',
    tagline: 'AI-Powered Music Recommendations from Photos',
    description: 'An AI-powered music recommendation app that generates personalized playlists based on photos. Users simply upload an image, and the app analyzes it using machine learning to recommend music that matches the mood and aesthetic of the photo.',
    role: 'iOS Developer',
    timeline: 'Published on App Store',
    category: 'ios',
    featured: true,
    status: 'published',
    statusLabel: 'App Store Published',
    thumbnail: '/images/projects/moodz-1.png',
    images: ['/images/projects/moodz-1.png', '/images/projects/moodz-2.png'],
    keyFeatures: [
      'Photo-based mood analysis using ML',
      'AI-powered music recommendations',
      'Personalized playlist generation',
      'Integration with Apple Music via MusicKit',
      'OpenAI API integration for enhanced recommendations'
    ],
    techStack: ['SwiftUI', 'Create ML', 'Core ML', 'MusicKit', 'OpenAI API'],
    challenges: 'Integrating multiple AI technologies (Create ML, Core ML, and OpenAI API) while maintaining smooth UX and performance. Implemented efficient image processing and caching strategies.',
    links: {
      appStore: 'https://apps.apple.com/id/app/moodz-ai-music-recommender/id6747572941'
    }
  },
  {
    id: 'raga',
    title: 'RAGA',
    tagline: 'Running Fitness Tracker with Real-Time Health Metrics',
    description: 'A comprehensive running fitness application designed to track running activities with real-time health metrics. The app connects to TWS devices to provide runners with live heart rate monitoring and training zone information during their workouts.',
    role: 'UI/UX Designer & Project Manager',
    timeline: 'Design Project - 3 weeks',
    category: 'ios',
    featured: true,
    status: 'completed',
    statusLabel: 'Design Complete',
    thumbnail: '/images/projects/raga-1.png',
    images: ['/images/projects/raga-1.png', '/images/projects/raga-2.png'],
    keyFeatures: [
      'Real-time heart rate monitoring',
      'Training zone tracking',
      'TWS device connectivity',
      'Running activity tracking',
      'Comprehensive design system',
      'Health metrics visualization'
    ],
    techStack: ['Figma'],
    impact: 'Created a complete design system and user experience for runners who want real-time health feedback during their workouts.',
    links: {
      demo: 'https://www.figma.com/proto/fkOHdD7nS0bcB9uHGvlDtD/Challenge-3?node-id=1-9&t=hmDFLz3kxQ5GDI5I-1'
    }
  },
  {
    id: 'umroh-ecommerce',
    title: 'Umroh E-Commerce Platform',
    tagline: 'Umroh Travel Package Booking Platform',
    description: 'A full-stack e-commerce platform developed during internship at PT Quadra Karya Santosa, specifically designed for Umroh (Islamic pilgrimage) travel package booking. The platform enables customers to browse and book Umroh packages while providing comprehensive admin tools for travel agencies to manage their offerings.',
    role: 'Full Stack Developer',
    timeline: 'Internship Project - 4 months',
    category: 'web',
    featured: false,
    status: 'completed',
    statusLabel: 'Internship Project',
    thumbnail: '/images/projects/gotix-1.png',
    images: ['/images/projects/gotix-1.png'],
    keyFeatures: [
      'Umroh package browsing and booking',
      'Customer booking management',
      'Admin dashboard for travel agencies',
      'Package management system',
      'RESTful API with Swagger documentation',
      'Secure payment integration'
    ],
    techStack: ['Next.js', 'Nest.js', 'RESTful API', 'Swagger'],
    links: {
      github: 'https://github.com/Quadra-Karya-Santosa/umroh-backend'
    }
  },
  {
    id: 'atma-kitchen',
    title: 'Atma Kitchen',
    tagline: 'Comprehensive Kitchen Business Management System',
    description: 'A comprehensive business management system for a kitchen/bakery business. The system handles end-to-end business processes from raw material management to delivery, including inventory management, digital storefront, order processing, and delivery tracking across both web and mobile platforms.',
    role: 'Full Stack Developer (Mobile & Web)',
    timeline: 'University Project - 3 months',
    category: 'web',
    featured: true,
    status: 'completed',
    statusLabel: 'University Project',
    thumbnail: '/images/projects/atmakitchen-1.png',
    images: ['/images/projects/atmakitchen-1.png'],
    keyFeatures: [
      'Raw material inventory management',
      'Digital storefront for products',
      'Order processing system',
      'Delivery tracking',
      'Cross-platform (Web & Mobile)',
      'End-to-end business process automation'
    ],
    techStack: ['Go (Golang)', 'React', 'Flutter'],
    links: {
      github: 'https://github.com/GabrielAllba/mobile-atmakitchen'
    }
  },
  {
    id: 'wecare',
    title: 'WeCare',
    tagline: 'Patient-Doctor Appointment Scheduling Platform',
    description: 'A mobile application designed to streamline the patient-doctor appointment scheduling process. WeCare simplifies healthcare access by allowing patients to easily book appointments with doctors based on their specific medical needs and doctor availability.',
    role: 'Frontend Developer',
    timeline: 'University Project - 2 months',
    category: 'web',
    featured: true,
    status: 'completed',
    statusLabel: 'University Project',
    thumbnail: '/images/projects/wecare-1.png',
    images: ['/images/projects/wecare-1.png'],
    keyFeatures: [
      'Doctor search and filtering',
      'Appointment booking system',
      'Real-time availability checking',
      'Patient medical history',
      'Appointment reminders',
      'Doctor profile management'
    ],
    techStack: ['Flutter', 'Firebase', 'Laravel'],
    links: {
      github: 'https://github.com/Allv16/WeCareAPI'
    }
  },
  {
    id: 'gotix',
    title: 'GoTix',
    tagline: 'Event Ticketing & Merchandise Platform',
    description: 'An event ticketing platform that enables event organizers to create and manage events while providing customers with a seamless ticket purchasing experience for events and merchandise.',
    role: 'Full Stack Developer',
    timeline: 'University Project - 2 months',
    category: 'web',
    featured: true,
    status: 'completed',
    statusLabel: 'University Project',
    thumbnail: '/images/projects/gotix-1.png',
    images: ['/images/projects/gotix-1.png'],
    keyFeatures: [
      'Event creation and management',
      'Ticket purchasing system',
      'Merchandise sales',
      'Event organizer dashboard',
      'Payment processing',
      'Order management'
    ],
    techStack: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'Laravel'],
    links: {
      github: 'https://github.com/Ayass23/PW2023_C_8_Laravel'
    }
  }
];

export const featuredProjects = projects.filter(p => p.featured);
