import { StudentProfile, ProjectItem, SkillItem } from '../types/portfolio';

export const INITIAL_PROFILE: StudentProfile = {
  name: import.meta.env.VITE_STUDENT_NAME || 'Tubagus Rofiudin',
  nim: import.meta.env.VITE_STUDENT_NIM || '231011400001',
  role: 'Mahasiswa Teknik Informatika & Frontend Web Developer',
  major: import.meta.env.VITE_STUDENT_MAJOR || 'S1 Teknik Informatika',
  university: import.meta.env.VITE_STUDENT_UNIVERSITY || 'Fakultas Ilmu Komputer',
  semester: 'Semester 5 (Aktif)',
  gpa: '3.88 / 4.00',
  email: 'rofiudinrofi3@gmail.com',
  location: 'Indonesia',
  githubUrl: 'https://github.com/rofiudin3',
  personalWebUrl: 'https://github.com/rofiudin3',
  reactAppUrl: import.meta.env.VITE_REACT_APP_URL || './',
  bio: 'Mahasiswa Teknik Informatika yang berfokus pada pengembangan aplikasi web modern menggunakan arsitektur Component-Based UI dengan React, TypeScript, dan Vite. Senang mempelajari desain antarmuka responsif, clean code, dan kolaborasi berbasis Git.',
  motto: 'Membangun solusi digital yang rapi, cepat, dan mudah digunakan.',
};

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    title: 'SiTugas Kuliah — Dashboard Tugas Mahasiswa',
    category: 'Web App',
    status: 'Selesai',
    description:
      'Aplikasi web pengelola daftar tugas kuliah mahasiswa berbasis React, TypeScript, dan Vite dengan fitur penyimpanan otomatis di LocalStorage, filter mata kuliah, dan kalkulasi bobot SKS.',
    techStack: ['React', 'TypeScript', 'Vite', 'CSS Grid', 'LocalStorage'],
    highlights: [
      'Manajemen CRUD tugas kuliah lengkap dengan prioritas & tenggat waktu',
      'Perhitungan otomatis persentase progres penyelesaian tugas & beban SKS',
      'Penerapan TypeScript Generics, Interface, dan Union Type',
    ],
    demoUrl: 'https://github.com/rofiudin3/SiTugaskuliah',
    repoUrl: 'https://github.com/rofiudin3/SiTugaskuliah',
    year: '2026',
    isFeatured: true,
  },
  {
    id: 'proj-2',
    title: 'Web Portofolio & Profil Mahasiswa Interaktif',
    category: 'Web App',
    status: 'Selesai',
    description:
      'Website profil dan portofolio mahasiswa dengan konsep Component-Based UI Development di React. Mendukung tambah proyek, filter kategori, pencarian real-time, dan kustomisasi biodata.',
    techStack: ['React 18', 'JSX', 'TypeScript', 'Vite', 'Responsive CSS'],
    highlights: [
      'Arsitektur modular dengan lebih dari 8 komponen React yang reusable',
      'Fitur interaktif tambah, hapus, ubah status, filter, dan sembunyikan detail',
      'Mendukung mode tampilan Gelap (Dark Mode) dan Terang (Light Mode)',
    ],
    demoUrl: './',
    repoUrl: 'https://github.com/rofiudin3',
    year: '2026',
    isFeatured: true,
  },
  {
    id: 'proj-3',
    title: 'Desain Sistem & UI Katalog Buku Perpustakaan Kampus',
    category: 'UI/UX',
    status: 'Selesai',
    description:
      'Perancangan antarmuka pengguna (UI/UX) dan prototipe interaktif untuk sistem pencarian katalog buku digital perpustakaan universitas yang ramah pengguna di perangkat mobile.',
    techStack: ['Figma', 'UI Components', 'Design System', 'Prototyping'],
    highlights: [
      'Penyusunan komponen desain atomik (Button, Badge, Card, Modal)',
      'Pengujian usability dengan waktu pencarian buku 40% lebih cepat',
    ],
    demoUrl: 'https://github.com/rofiudin3',
    repoUrl: 'https://github.com/rofiudin3',
    year: '2025',
    isFeatured: false,
  },
  {
    id: 'proj-4',
    title: 'REST API Sistem Presensi & Kegiatan UKM Kampus',
    category: 'Backend',
    status: 'Dalam Pengembangan',
    description:
      'Layanan backend API untuk pencatatan kehadiran anggota Unit Kegiatan Mahasiswa (UKM) beserta jadwal kegiatan kampus terintegrasi.',
    techStack: ['Node.js', 'TypeScript', 'REST API', 'JSON', 'Git'],
    highlights: [
      'Endpoint autentikasi dan validasi token kehadiran mahasiswa',
      'Dokumentasi endpoint rapi untuk dikonsumsi oleh frontend React',
    ],
    demoUrl: 'https://github.com/rofiudin3',
    repoUrl: 'https://github.com/rofiudin3',
    year: '2026',
    isFeatured: false,
  },
];

export const INITIAL_SKILLS: SkillItem[] = [
  {
    id: 'skill-1',
    name: 'React & Component-Based UI (JSX)',
    category: 'Frontend',
    level: 'Mahir',
    percentage: 90,
  },
  {
    id: 'skill-2',
    name: 'JavaScript (ES6+) & TypeScript',
    category: 'Frontend',
    level: 'Mahir',
    percentage: 88,
  },
  {
    id: 'skill-3',
    name: 'HTML5, CSS3, Flexbox & Grid Responsif',
    category: 'Frontend',
    level: 'Mahir',
    percentage: 92,
  },
  {
    id: 'skill-4',
    name: 'Vite & NPM Package Management',
    category: 'Tools & Lainnya',
    level: 'Mahir',
    percentage: 85,
  },
  {
    id: 'skill-5',
    name: 'Git & GitHub Version Control',
    category: 'Tools & Lainnya',
    level: 'Mahir',
    percentage: 88,
  },
  {
    id: 'skill-6',
    name: 'Node.js & Integrasi REST API',
    category: 'Backend',
    level: 'Menengah',
    percentage: 78,
  },
];
