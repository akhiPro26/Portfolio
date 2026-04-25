export interface HeroSection {
  name: string;
  role: string;
  bio: string;
  location: string;
  image?: string;
  socialLinks: {
    linkedin?: string;
    github?: string;
    twitter?: string;
    email?: string;
  };
}

export interface Skill {
  name: string;
  level?: number; // 0-100
  category: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image?: string;
  techStack: string[];
  githubLink?: string;
  liveLink?: string;
}

export interface ResearchPaper {
  id: string;
  title: string;
  authors: string;
  publication: string;
  date: string;
  link?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  period: string;
  description: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  link?: string;
}

export interface ContactInfo {
  email: string;
  phone?: string;
  location: string;
  formEnabled: boolean;
}

export interface CustomSection {
  id: string;
  title: string;
  content: string | any[];
  type: 'text' | 'list' | 'cards';
}

export interface PortfolioData {
  hero: HeroSection;
  skills: Skill[];
  projects: Project[];
  researchPapers: ResearchPaper[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  contact: ContactInfo;
  customSections: CustomSection[];
}
