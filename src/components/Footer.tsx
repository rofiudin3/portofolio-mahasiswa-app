import React from 'react';
import { StudentProfile } from '../types/portfolio';
import { Badge } from './Badge';

interface FooterProps {
  profile: StudentProfile;
  onResetData: () => void;
}

/**
 * Component: Footer
 * Menampilkan informasi identitas mahasiswa (Nama & NIM), link menuju
 * aplikasi React / GitHub, serta tombol reset data ke kondisi awal.
 */
export function Footer({
  profile,
  onResetData,
}: FooterProps): React.JSX.Element {
  return (
    <footer className="app-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <div className="footer-identity">
            <strong>{profile.name}</strong>
            <Badge label={`NIM: ${profile.nim}`} variant="info" />
          </div>
          <p className="footer-desc">
            Tugas Pengembangan Aplikasi Web —{' '}
            <em>Component-Based UI Development with React &amp; Vite</em>
          </p>
        </div>

        <div className="footer-links">
          <a
            href={profile.reactAppUrl || './'}
            target="_blank"
            rel="noreferrer"
            className="footer-link"
          >
            🚀 Link Aplikasi React
          </a>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="footer-link"
          >
            💻 GitHub Repository
          </a>
          <button
            type="button"
            className="btn-reset-link"
            onClick={onResetData}
            title="Kembalikan data contoh awal"
          >
            🔄 Reset Data Default
          </button>
        </div>
      </div>
    </footer>
  );
}
