import React, { useState } from 'react';
import { SkillCategory, SkillItem, SkillLevel } from '../types/portfolio';
import { Badge } from './Badge';
import { SectionHeader } from './SectionHeader';

interface SkillSectionProps {
  skills: SkillItem[];
  onAddSkill: (
    name: string,
    category: SkillCategory,
    level: SkillLevel,
    percentage: number
  ) => void;
  onDeleteSkill: (id: string) => void;
}

const SKILL_CATEGORIES: ('Semua' | SkillCategory)[] = [
  'Semua',
  'Frontend',
  'Backend',
  'Tools & Lainnya',
];

/**
 * Component: SkillSection
 * Menampilkan daftar keahlian mahasiswa dengan filter kategori, progress bar visual,
 * serta fitur interaktif untuk menambahkan dan menghapus skill.
 */
export function SkillSection({
  skills,
  onAddSkill,
  onDeleteSkill,
}: SkillSectionProps): React.JSX.Element {
  const [selectedCategory, setSelectedCategory] = useState<
    'Semua' | SkillCategory
  >('Semua');
  const [showSkillForm, setShowSkillForm] = useState<boolean>(false);
  const [skillName, setSkillName] = useState<string>('');
  const [skillCat, setSkillCat] = useState<SkillCategory>('Frontend');
  const [skillLevel, setSkillLevel] = useState<SkillLevel>('Mahir');
  const [skillPercentage, setSkillPercentage] = useState<number>(85);

  const filteredSkills = skills.filter(
    (s) => selectedCategory === 'Semua' || s.category === selectedCategory
  );

  const handleCreateSkill = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!skillName.trim()) return;
    onAddSkill(skillName.trim(), skillCat, skillLevel, skillPercentage);
    setSkillName('');
    setShowSkillForm(false);
  };

  return (
    <section className="skills-section" aria-label="Keahlian Mahasiswa">
      <SectionHeader
        badgeText="Kompetensi Teknis"
        badgeVariant="info"
        title="⚡ Keahlian & Teknologi"
        subtitle="Daftar keahlian pemrograman dan tools pengembangan web yang dikuasai."
        action={
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setShowSkillForm((prev) => !prev)}
          >
            {showSkillForm ? '✖ Tutup Form Skill' : '➕ Tambah Keahlian'}
          </button>
        }
      />

      {/* Conditional Rendering: Form Tambah Keahlian Baru */}
      {showSkillForm && (
        <form onSubmit={handleCreateSkill} className="card skill-add-form">
          <div className="form-grid-4">
            <div className="form-group">
              <label htmlFor="skill-name">Nama Keahlian / Teknologi *</label>
              <input
                id="skill-name"
                type="text"
                placeholder="Contoh: Tailwind CSS / Next.js"
                value={skillName}
                onChange={(e) => setSkillName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="skill-cat">Kategori</label>
              <select
                id="skill-cat"
                value={skillCat}
                onChange={(e) => setSkillCat(e.target.value as SkillCategory)}
              >
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Tools & Lainnya">Tools &amp; Lainnya</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="skill-level">Tingkat Penguasaan</label>
              <select
                id="skill-level"
                value={skillLevel}
                onChange={(e) => setSkillLevel(e.target.value as SkillLevel)}
              >
                <option value="Pemula">Pemula</option>
                <option value="Menengah">Menengah</option>
                <option value="Mahir">Mahir</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="skill-pct">Persentase ({skillPercentage}%)</label>
              <input
                id="skill-pct"
                type="range"
                min={30}
                max={100}
                step={5}
                value={skillPercentage}
                onChange={(e) => setSkillPercentage(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="form-actions-row">
            <button type="submit" className="btn btn-primary btn-sm">
              ✅ Tambahkan ke Daftar Skill
            </button>
          </div>
        </form>
      )}

      {/* Filter Tab Kategori Keahlian */}
      <div className="skill-filter-tabs" role="tablist">
        {SKILL_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            className={`tab-pill ${
              selectedCategory === category ? 'tab-pill-active' : ''
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* List Rendering: Menampilkan daftar skill menggunakan .map() dan key */}
      {filteredSkills.length === 0 ? (
        <div className="card empty-state">
          <p>Belum ada data keahlian pada kategori ini.</p>
        </div>
      ) : (
        <div className="skills-grid">
          {filteredSkills.map((skill) => (
            <div key={skill.id} className="card skill-card">
              <div className="skill-card-top">
                <div>
                  <h3 className="skill-name">{skill.name}</h3>
                  <div className="skill-badges">
                    <Badge label={skill.category} variant="neutral" />
                    <Badge
                      label={skill.level}
                      variant={
                        skill.level === 'Mahir'
                          ? 'success'
                          : skill.level === 'Menengah'
                          ? 'info'
                          : 'warning'
                      }
                    />
                  </div>
                </div>

                <div className="skill-right-actions">
                  <strong className="skill-pct">{skill.percentage}%</strong>
                  <button
                    type="button"
                    className="btn-icon-delete"
                    onClick={() => onDeleteSkill(skill.id)}
                    title={`Hapus keahlian ${skill.name}`}
                    aria-label={`Hapus keahlian ${skill.name}`}
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="skill-progress-track">
                <div
                  className="skill-progress-fill"
                  style={{ width: `${skill.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
