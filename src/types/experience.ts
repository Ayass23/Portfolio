export interface Experience {
  id: string;
  role: string;
  organization: string;
  duration: string;
  type: 'full-time' | 'internship' | 'part-time' | 'apprenticeship';
  location: string;
  description: string;
  highlights: string[];
  techStack: string[];
  skills: string[];
  statusBadges?: string[];
  logo?: string;
}

export interface OrganizationalExperience {
  id: string;
  role: string;
  organization: string;
  duration: string;
  responsibilities: string[];
}
