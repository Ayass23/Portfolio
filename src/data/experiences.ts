import { Experience, OrganizationalExperience } from '@/types/experience';

export const experiences: Experience[] = [
  {
    id: 'ada-bali',
    role: 'Software Development and Product Management',
    organization: 'Apple Developer Academy Bali',
    duration: 'March 2025 - Present',
    type: 'apprenticeship',
    location: 'Bali, Indonesia',
    description: 'Selected into Apple Developer Academy Bali, a highly competitive program with only 5% acceptance rate. Working with international teammates from 15 different countries on iOS projects that range from AI-based tools to social impact applications.',
    highlights: [
      'Led multiple iOS projects in international teams of 4-6 members',
      'Developed and published Moodz on App Store - AI-powered music recommendation using SwiftUI, CoreML, and MusicKit',
      'Designed Raga fitness tracking app with complete design system and user-friendly interface',
      'Built Paddy menstrual health education app, now competing in UNICEF\'s 8th Global Competition on Design for Future Education 2025',
      'Completed projects in intensive 5-week development sprints'
    ],
    techStack: ['SwiftUI', 'CoreML', 'MusicKit', 'AVFoundation', 'Figma', 'Design Thinking'],
    skills: ['iOS Development', 'Team Leadership', 'Design Thinking', 'Project Management'],
    statusBadges: ['App Store Published', 'UNICEF Competitor']
  },
  {
    id: 'quadra',
    role: 'Full Stack Developer',
    organization: 'PT Quadra Karya Santosa',
    duration: 'Sep 2024 - Jan 2025',
    type: 'internship',
    location: 'Remote - Web Development',
    description: 'Full-stack development internship focused on building scalable web applications for religious travel services. Worked as the primary client contact, managing project scope and technical implementation.',
    highlights: [
      'Developed back-end system for Umrah web application using NestJS and TypeScript',
      'Applied Clean Architecture principles for scalability and maintainability',
      'Built front-end interface using Next.js with organized component structure',
      'Served as main client contact: gathered requirements, created UI/UX mockups in Figma',
      'Wrote comprehensive Product Requirements Document (PRD) and managed project scope'
    ],
    techStack: ['NestJS', 'Next.js', 'TypeScript', 'Figma', 'Clean Architecture', 'REST APIs'],
    skills: ['Client Communication', 'Full-Stack Development', 'Technical Documentation']
  },
  {
    id: 'uajy-lecturer',
    role: 'Assistant Lecturer for Website Programming',
    organization: 'Universitas Atma Jaya Yogyakarta',
    duration: 'Aug 2024 - Jan 2025',
    type: 'part-time',
    location: 'Yogyakarta, Indonesia',
    description: 'Taught and mentored over 200 undergraduate students in Web Programming course, covering Laravel framework from basics to advanced features. Provided hands-on tutorials and individual support for students\' technical challenges.',
    highlights: [
      'Taught 200+ undergraduate students Web Programming course',
      'Led technical sessions on building full-stack applications with Laravel framework',
      'Covered back-end development: MVC architecture, API development, database systems',
      'Guided students on integrating React front-end with Laravel API back-end',
      'Provided one-on-one debugging support and concept explanation'
    ],
    techStack: ['Laravel', 'PHP', 'MySQL', 'React', 'phpMyAdmin', 'MVC Architecture'],
    skills: ['Teaching', 'Technical Mentoring', 'Public Speaking', 'Curriculum Development']
  },
  {
    id: 'ada-uc',
    role: 'Foundational Training',
    organization: 'Apple Developer Academy @ UC',
    duration: '2023',
    type: 'part-time',
    location: 'University of California Program',
    description: 'Completed foundational training program in iOS development, design thinking, and project management. Gained hands-on experience through team projects and public speaking exercises.',
    highlights: [
      'Finished comprehensive iOS development training',
      'Learned design thinking methodology and project management principles',
      'Developed public speaking skills through presentations',
      'Gained hands-on team project experience',
      'Built foundation for advanced iOS development'
    ],
    techStack: ['iOS Development Fundamentals', 'Swift', 'Design Thinking'],
    skills: ['iOS Basics', 'Team Collaboration', 'Presentation Skills']
  }
];

export const organizationalExperiences: OrganizationalExperience[] = [
  {
    id: 'himaforka-hr-board',
    role: 'Human Resources Board Member',
    organization: 'HIMAFORKA - Himpunan Mahasiswa Informatika UAJY',
    duration: '2023',
    responsibilities: [
      'Led team in managing human resources and organizational development initiatives',
      'Designed and coordinated event content for multiple campus activities',
      'Ensured alignment with organizational goals and student engagement'
    ]
  },
  {
    id: 'fti-election',
    role: 'Vice Chair',
    organization: 'FTI UAJY General Election Committee',
    duration: '2022',
    responsibilities: [
      'Coordinated team of 20+ members to organize faculty-wide general election',
      'Managed logistics, timelines, and inter-division communication',
      'Successfully organized democratic election process for all FTI students'
    ]
  },
  {
    id: 'himaforka-hr',
    role: 'Human Resources Member',
    organization: 'HIMAFORKA - Himpunan Mahasiswa Informatika UAJY',
    duration: '2021 - 2022',
    responsibilities: [
      'Designed event content and promotional materials for campus activities',
      'Initiated collaboration events with external organizations',
      'Contributed to strategic planning and member engagement discussions'
    ]
  }
];
