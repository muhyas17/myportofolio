export type RoutePath = '/' | '/about' | '/portfolio' | '/contact';

export type ThemeMode = 'light' | 'dark';

export interface OwnerProfile {
  displayName: string;
  handle: string;
  age?: number;
  phone?: string;
  roleTitle: string;
  location: string;
  currentStage: string;
  headline: string;
  shortBio: string;
  extendedIntro: string;
  backgroundStory: string;
  avatarUrl: string;
  deskHeroUrl: string;
  email: string;
  githubUrl: string;
  githubHandle: string;
  socialLinks: {
    label: string;
    handle: string;
    url: string;
    isPlaceholder: boolean;
  }[];
  isPlaceholder: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  period: string;
  status: string;
  highlights: string[];
  isPlaceholder: boolean;
}

export interface PklExperience {
  id: string;
  company: string;
  role: string;
  division: string;
  period: string;
  summary: string;
  responsibilities: string[];
  toolsUsed: string[];
  isPlaceholder: boolean;
}

export interface JourneyStage {
  id: string;
  phase: string;
  title: string;
  period: string;
  description: string;
  progressUnits: number; // 1 to 5 for 16-bit HUD bar
  statusLabel: string;
}

export interface SkillItem {
  name: string;
  category: 'Jaringan & Linux' | 'Pemrograman & Web' | 'Desain & Tools';
  levelUnits: number; // 1 to 5
  levelText: string;
}

export interface WebTechItem {
  id: string;
  name: string;
  group: string;
  roleLabel: string;
  usage: string;
  tone: 'sage' | 'teal' | 'yellow' | 'pink' | 'lavender';
}

export interface ActivityItem {
  id: string;
  title: string;
  category: string;
  period: string;
  description: string;
  isPlaceholder: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: string;
  credentialId: string | null;
  credentialUrl: string | null;
  summary: string;
  isPlaceholder: boolean;
}

export type ProjectCategory = 'All' | 'Web Dev' | 'UI / Pixel' | 'School / PKL';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  summary: string;
  problemAndGoal: string;
  developmentProcess: string[];
  technologies: string[];
  imageUrl: string;
  liveDemoUrl: string | null;
  sourceCodeUrl: string | null;
  featured: boolean;
  isPlaceholder: boolean;
}

export type HomeWindowId =
  | 'welcome'
  | 'projects'
  | 'quest_activities'
  | 'pixel_paint'
  | 'snake_game'
  | 'retro_quiz'
  | 'synth_8bit';

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DesktopWindowState {
  id: HomeWindowId;
  title: string;
  shortLabel: string;
  accentToken: 'sage' | 'teal' | 'yellow' | 'pink' | 'lavender' | 'blue';
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  x: number;
  y: number;
  width: number;
  minHeight: number;
}
