export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: 'AI & ML' | 'Full-Stack' | 'AI Systems' | 'Web & UI';
  year: string;
  description: string;
  longDescription: string;
  problemSolved: string;
  features: string[];
  architecture?: {
    frontend?: string;
    backend?: string;
    aiEngine?: string;
    database?: string;
    deployment?: string;
  };
  technologies: string[];
  metrics?: { label: string; value: string }[];
  liveUrl?: string;
  githubUrl?: string;
  status: 'In Development' | 'Prototype' | 'Production Ready';
  previewMockupType: 'marketplace' | 'intelligence' | 'agent-platform' | 'grand-horizon';
}

export interface SkillCategory {
  title: string;
  tag: string;
  description: string;
  skills: {
    name: string;
    experience: string;
    level: 'Core' | 'Advanced' | 'Practicing';
    notes?: string;
  }[];
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  organization: string;
  location: string;
  roleType: 'Education' | 'Learning & Experimentation' | 'Engineering Focus';
  description: string;
  highlights: string[];
  skillsApplied: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  type: 'Academic & Learning' | 'Technical Milestone' | 'Open Source & Build';
  description: string;
  badge?: string;
  linkText?: string;
  linkUrl?: string;
  verified: boolean;
}
