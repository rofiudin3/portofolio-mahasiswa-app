export type ProjectCategory = 'Web App' | 'UI/UX' | 'Mobile' | 'Backend';

export type ProjectStatus = 'Selesai' | 'Dalam Pengembangan';

export type FilterCategory = 'Semua' | ProjectCategory;

export type FilterStatus = 'Semua' | ProjectStatus;

export type SkillCategory = 'Frontend' | 'Backend' | 'Tools & Lainnya';

export type SkillLevel = 'Pemula' | 'Menengah' | 'Mahir';

export type NavSection = 'semua' | 'profil' | 'proyek' | 'keahlian';

export interface StudentProfile {
  name: string;
  nim: string;
  role: string;
  major: string;
  university: string;
  semester: string;
  gpa: string;
  email: string;
  location: string;
  githubUrl: string;
  personalWebUrl: string;
  reactAppUrl: string;
  bio: string;
   motto: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  description: string;
  techStack: string[];
  highlights: string[];
  demoUrl: string;
  repoUrl: string;
  year: string;
  isFeatured: boolean;
}

export interface NewProjectFormData {
  title: string;
  category: ProjectCategory;
  status: ProjectStatus;
  description: string;
  techStackInput: string;
  highlightsInput: string;
  demoUrl: string;
  repoUrl: string;
  year: string;
  isFeatured: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  percentage: number;
}
