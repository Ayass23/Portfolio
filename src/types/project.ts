export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  role: string;
  timeline: string;
  category: 'ios' | 'web' | 'competition';
  featured: boolean;
  status: 'published' | 'development' | 'competing' | 'completed';
  statusLabel: string;
  thumbnail: string;
  images: string[];
  keyFeatures: string[];
  techStack: string[];
  challenges?: string;
  impact?: string;
  links: {
    appStore?: string;
    github?: string;
    demo?: string;
    caseStudy?: string;
  };
}
