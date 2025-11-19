export interface SkillCategory {
  title: string;
  skills: string[];
  subcategories?: {
    [key: string]: string[];
  };
}

export const skills: SkillCategory[] = [
  {
    title: 'iOS Development',
    skills: [
      'SwiftUI',
      'CoreML & MusicKit',
      'AVFoundation',
      'Vision Framework',
      'Firebase Integration',
      'App Store Publishing'
    ]
  },
  {
    title: 'Web Development',
    subcategories: {
      'Frontend': [
        'React & Next.js',
        'Tailwind CSS',
        'TypeScript'
      ],
      'Backend': [
        'NestJS',
        'Laravel & PHP',
        'REST APIs'
      ],
      'Database': [
        'MySQL',
        'Firebase'
      ]
    },
    skills: []
  },
  {
    title: 'Tools & Platforms',
    skills: [
      'Git & GitHub',
      'Figma',
      'Jira',
      'Xcode & VSCode',
      'Postman'
    ]
  },
  {
    title: 'Soft Skills',
    skills: [
      'Cross-cultural Collaboration',
      'Project Management',
      'Public Speaking & Teaching',
      'UI/UX Design Thinking',
      'Client Communication'
    ]
  }
];

export const stats = [
  {
    value: '6+ Months',
    label: 'Development Experience',
    icon: '💼'
  },
  {
    value: '3 Projects',
    label: 'Published & Competing',
    icon: '🚀'
  },
  {
    value: '15+ Countries',
    label: 'International Collaboration',
    icon: '🌍'
  },
  {
    value: '200+ Students',
    label: 'Taught & Mentored',
    icon: '👨‍🏫'
  }
];
