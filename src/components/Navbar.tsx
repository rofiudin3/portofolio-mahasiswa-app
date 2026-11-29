import React from 'react';
import { NavSection, StudentProfile } from '../types/portfolio';
import { Badge } from './Badge';

interface NavbarProps {
  profile: StudentProfile;
  activeSection: NavSection;
  onSelectSection: (section: NavSection) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

interface NavItem {
  id: NavSection;
  label: string;
  icon: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'semua', label: 'Beranda Lengkap', icon: '🏠' },
  { id: 'profil', label: 'Profil & Biodata', icon: '👨‍🎓' },
  { id: 'proyek', label: 'Proyek Portofolio', icon: '🚀' },
  { id: 'keahlian', label: 'Keahlian & Skill', icon: '⚡' },
];

/**
 * Component: Navbar
 * Menampilkan identitas Nama & NIM mahasiswa, navigasi halaman yang jelas,
 * link menuju aplikasi React, serta tombol pengubah tema (Dark/Light Mode).
 */
export function Navbar({
  profile,
  activeSection,
  onSelectSection,
  darkMode,
  onToggleDarkMode,
}: NavbarProps): React.JSX.Element {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <div
          className="navbar-brand"
          onClick={() => onSelectSection('semua')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter') onSelectSection('semua');
          }}
        >
          <div className="avatar-circle" aria-hidden="true">
            {profile.name
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)
              .toUpperCase()}
          </div>
          <div className="brand-meta">
            <div className="brand-name-row">
              <span className="brand-name">{profile.name}</span>
              <Badge label={`NIM: ${profile.nim}`} variant="primary" />
            </div>
            <span className="brand-role">{profile.major}</span>
          </div>
        </div>

        <nav className="navbar-menu" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`nav-link ${
                activeSection === item.id ? 'nav-link-active' : ''
              }`}
              onClick={() => onSelectSection(item.id)}
            >
              <span aria-hidden="true">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="navbar-actions">
          <a
            href={profile.reactAppUrl || './'}
            target="_blank"
            rel="noreferrer"
            className="btn btn-sm btn-outline-primary"
            title="Buka Link Aplikasi React"
          >
            🔗 Aplikasi React
          </a>
          <button
            type="button"
            className="btn-theme-toggle"
            onClick={onToggleDarkMode}
            aria-label="Ubah Tema Gelap atau Terang"
            title={darkMode ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap'}
          >
            {darkMode ? '☀️ Terang' : '🌙 Gelap'}
          </button>
        </div>
      </div>
    </header>
  );
}
