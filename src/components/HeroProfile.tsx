import React, { useState } from 'react';
import { StudentProfile } from '../types/portfolio';
import { Badge } from './Badge';

interface HeroProfileProps {
  profile: StudentProfile;
  onUpdateProfile: (updated: StudentProfile) => void;
  onJumpToProjects: () => void;
}

/**
 * Component: HeroProfile
 * Menerapkan Props, State (useState), Event Handling (onClick, onChange, onSubmit),
 * serta Conditional Rendering (Menampilkan/Menyembunyikan Detail Biodata & Form Edit Profil/NIM).
 */
export function HeroProfile({
  profile,
  onUpdateProfile,
  onJumpToProjects,
}: HeroProfileProps): React.JSX.Element {
  // State untuk menampilkan / menyembunyikan informasi detail biodata akademik
  const [showDetailBio, setShowDetailBio] = useState<boolean>(true);
  // State untuk menampilkan / menyembunyikan form edit Nama & NIM mahasiswa
  const [isEditingProfile, setIsEditingProfile] = useState<boolean>(false);
  const [draftProfile, setDraftProfile] = useState<StudentProfile>(profile);

  const handleOpenEdit = (): void => {
    setDraftProfile(profile);
    setIsEditingProfile(true);
  };

  const handleSaveProfile = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!draftProfile.name.trim() || !draftProfile.nim.trim()) {
      return;
    }
    onUpdateProfile({
      ...draftProfile,
      name: draftProfile.name.trim(),
      nim: draftProfile.nim.trim(),
    });
    setIsEditingProfile(false);
  };

  return (
    <section className="hero-section" aria-label="Profil Mahasiswa">
      <div className="card hero-card">
        <div className="hero-top-grid">
          <div className="hero-avatar-box">
            <div className="hero-avatar-large" aria-hidden="true">
              <span>
                {profile.name
                  .split(' ')
                  .map((part) => part[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase()}
              </span>
            </div>
            <Badge label="Mahasiswa Aktif" variant="success" icon="●" />
          </div>

          <div className="hero-info">
            <div className="hero-badges-row">
              <Badge
                label={`NIM: ${profile.nim}`}
                variant="primary"
                icon="🪪"
              />
              <Badge label={profile.major} variant="info" icon="🎓" />
              <Badge label={profile.semester} variant="neutral" icon="📅" />
            </div>

            <h1 className="hero-name">{profile.name}</h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-bio">{profile.bio}</p>

            <div className="hero-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={onJumpToProjects}
              >
                🚀 Lihat Proyek Portofolio
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowDetailBio((prev) => !prev)}
              >
                {showDetailBio
                  ? '🙈 Sembunyikan Biodata Lengkap'
                  : '👁️ Tampilkan Biodata Lengkap'}
              </button>

              <button
                type="button"
                className="btn btn-outline"
                onClick={() =>
                  isEditingProfile
                    ? setIsEditingProfile(false)
                    : handleOpenEdit()
                }
              >
                {isEditingProfile ? '✖ Tutup Edit Profil' : '✏️ Edit Nama & NIM'}
              </button>
            </div>
          </div>
        </div>

        {/* Conditional Rendering 1: Menampilkan atau Menyembunyikan Informasi Biodata Lengkap */}
        {showDetailBio && (
          <div className="bio-detail-panel">
            <div className="bio-detail-header">
              <h3>📋 Informasi Akademik &amp; Kontak Mahasiswa</h3>
              <span className="bio-motto">&ldquo;{profile.motto}&rdquo;</span>
            </div>
            <div className="bio-detail-grid">
              <div className="bio-item">
                <span className="bio-label">Nama Lengkap</span>
                <strong className="bio-value">{profile.name}</strong>
              </div>
              <div className="bio-item">
                <span className="bio-label">Nomor Induk Mahasiswa (NIM)</span>
                <strong className="bio-value highlight-nim">
                  {profile.nim}
                </strong>
              </div>
              <div className="bio-item">
                <span className="bio-label">Program Studi</span>
                <strong className="bio-value">{profile.major}</strong>
              </div>
              <div className="bio-item">
                <span className="bio-label">Fakultas / Perguruan Tinggi</span>
                <strong className="bio-value">{profile.university}</strong>
              </div>
              <div className="bio-item">
                <span className="bio-label">Semester &amp; IPK</span>
                <strong className="bio-value">
                  {profile.semester} • IPK {profile.gpa}
                </strong>
              </div>
              <div className="bio-item">
                <span className="bio-label">Email &amp; Domisili</span>
                <strong className="bio-value">
                  {profile.email} ({profile.location})
                </strong>
              </div>
              <div className="bio-item">
                <span className="bio-label">GitHub Repository</span>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bio-link"
                >
                  {profile.githubUrl}
                </a>
              </div>
              <div className="bio-item">
                <span className="bio-label">Tautan Aplikasi React</span>
                <a
                  href={profile.reactAppUrl || './'}
                  target="_blank"
                  rel="noreferrer"
                  className="bio-link"
                >
                  Buka Aplikasi React ↗
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Conditional Rendering 2: Form Interaktif Edit Profil & NIM Mahasiswa */}
        {isEditingProfile && (
          <form onSubmit={handleSaveProfile} className="profile-edit-form">
            <h3>✏️ Perbarui Identitas Mahasiswa (Nama, NIM &amp; Akademik)</h3>
            <div className="form-grid-3">
              <div className="form-group">
                <label htmlFor="student-name">Nama Mahasiswa *</label>
                <input
                  id="student-name"
                  type="text"
                  value={draftProfile.name}
                  onChange={(e) =>
                    setDraftProfile({ ...draftProfile, name: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="student-nim">NIM Mahasiswa *</label>
                <input
                  id="student-nim"
                  type="text"
                  value={draftProfile.nim}
                  onChange={(e) =>
                    setDraftProfile({ ...draftProfile, nim: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="student-major">Program Studi</label>
                <input
                  id="student-major"
                  type="text"
                  value={draftProfile.major}
                  onChange={(e) =>
                    setDraftProfile({ ...draftProfile, major: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="student-univ">Fakultas / Universitas</label>
                <input
                  id="student-univ"
                  type="text"
                  value={draftProfile.university}
                  onChange={(e) =>
                    setDraftProfile({
                      ...draftProfile,
                      university: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="student-semester">Semester</label>
                <input
                  id="student-semester"
                  type="text"
                  value={draftProfile.semester}
                  onChange={(e) =>
                    setDraftProfile({
                      ...draftProfile,
                      semester: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="student-react-url">
                  URL Aplikasi React / Website Pribadi
                </label>
                <input
                  id="student-react-url"
                  type="text"
                  value={draftProfile.reactAppUrl}
                  onChange={(e) =>
                    setDraftProfile({
                      ...draftProfile,
                      reactAppUrl: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="student-bio">Deskripsi Singkat / Bio</label>
              <textarea
                id="student-bio"
                rows={2}
                value={draftProfile.bio}
                onChange={(e) =>
                  setDraftProfile({ ...draftProfile, bio: e.target.value })
                }
              />
            </div>

            <div className="form-actions-row">
              <button type="submit" className="btn btn-primary">
                💾 Simpan Identitas Mahasiswa
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setIsEditingProfile(false)}
              >
                Batal
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
