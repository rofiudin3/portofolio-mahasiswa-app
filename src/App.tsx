import React, { useState, useEffect, useMemo } from 'react';
import {
  FilterCategory,
  FilterStatus,
  NavSection,
  NewProjectFormData,
  ProjectItem,
  SkillCategory,
  SkillItem,
  SkillLevel,
  StudentProfile,
} from './types/portfolio';
import {
  INITIAL_PROFILE,
  INITIAL_PROJECTS,
  INITIAL_SKILLS,
} from './data/initialPortfolio';
import { Navbar } from './components/Navbar';
import { HeroProfile } from './components/HeroProfile';
import { StatCard, StatCardProps } from './components/StatCard';
import { SectionHeader } from './components/SectionHeader';
import { ProjectForm } from './components/ProjectForm';
import { ProjectCard } from './components/ProjectCard';
import { SkillSection } from './components/SkillSection';
import { Footer } from './components/Footer';
import './App.css';

const STORAGE_KEYS = {
  PROFILE: 'portofolio_mhs_profile_v1',
  PROJECTS: 'portofolio_mhs_projects_v1',
  SKILLS: 'portofolio_mhs_skills_v1',
  THEME: 'portofolio_mhs_theme_v1',
};

const CATEGORY_TABS: FilterCategory[] = [
  'Semua',
  'Web App',
  'UI/UX',
  'Mobile',
  'Backend',
];

const STATUS_TABS: FilterStatus[] = [
  'Semua',
  'Selesai',
  'Dalam Pengembangan',
];

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function App(): React.JSX.Element {
  // 1. State Identitas Profil & NIM Mahasiswa
  const [profile, setProfile] = useState<StudentProfile>(() =>
    loadStorage<StudentProfile>(STORAGE_KEYS.PROFILE, INITIAL_PROFILE)
  );

  // 2. State Daftar Proyek Portofolio
  const [projects, setProjects] = useState<ProjectItem[]>(() =>
    loadStorage<ProjectItem[]>(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS)
  );

  // 3. State Daftar Keahlian (Skills)
  const [skills, setSkills] = useState<SkillItem[]>(() =>
    loadStorage<SkillItem[]>(STORAGE_KEYS.SKILLS, INITIAL_SKILLS)
  );

  // 4. State Navigasi, Filter, Pencarian, & Tampilan
  const [activeSection, setActiveSection] = useState<NavSection>('semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<FilterCategory>('Semua');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('Semua');
  const [onlyFeatured, setOnlyFeatured] = useState<boolean>(false);
  const [showAddProjectForm, setShowAddProjectForm] = useState<boolean>(false);
  const [darkMode, setDarkMode] = useState<boolean>(() =>
    loadStorage<boolean>(STORAGE_KEYS.THEME, false)
  );
  const [toastMessage, setToastMessage] = useState<string>('');

  // Simpan perubahan ke LocalStorage
  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_KEYS.PROJECTS,
      JSON.stringify(projects)
    );
  }, [projects]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.SKILLS, JSON.stringify(skills));
  }, [skills]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(darkMode));
  }, [darkMode]);

  const showToast = (msg: string): void => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 3200);
  };

  // Data Statistik untuk dikirim sebagai Props ke Reusable Component <StatCard />
  const statCards: StatCardProps[] = useMemo(() => {
    const totalProjects = projects.length;
    const completedProjects = projects.filter(
      (p) => p.status === 'Selesai'
    ).length;
    const featuredProjects = projects.filter((p) => p.isFeatured).length;

    return [
      {
        icon: '🚀',
        label: 'Total Proyek Portofolio',
        value: totalProjects,
        helperText: `${featuredProjects} proyek unggulan (featured)`,
        accent: 'indigo',
      },
      {
        icon: '✅',
        label: 'Proyek Selesai',
        value: completedProjects,
        helperText: `${
          totalProjects - completedProjects
        } sedang dalam pengembangan`,
        accent: 'emerald',
      },
      {
        icon: '⚡',
        label: 'Kompetensi & Skill',
        value: skills.length,
        helperText: 'Teknologi pengembangan web & tools',
        accent: 'amber',
      },
      {
        icon: '🎓',
        label: 'Indeks Prestasi (IPK)',
        value: profile.gpa,
        helperText: `${profile.major} • ${profile.semester}`,
        accent: 'sky',
      },
    ];
  }, [projects, skills, profile]);

  // Filter & Pencarian Proyek Portofolio
  const filteredProjects: ProjectItem[] = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      const matchCategory =
        categoryFilter === 'Semua' || project.category === categoryFilter;
      const matchStatus =
        statusFilter === 'Semua' || project.status === statusFilter;
      const matchFeatured = !onlyFeatured || project.isFeatured;
      const matchQuery =
        query === '' ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.techStack.some((t) => t.toLowerCase().includes(query));

      return matchCategory && matchStatus && matchFeatured && matchQuery;
    });
  }, [projects, categoryFilter, statusFilter, onlyFeatured, searchQuery]);

  // Event Handlers: Profil Mahasiswa
  const handleUpdateProfile = (updated: StudentProfile): void => {
    setProfile(updated);
    showToast(`Identitas mahasiswa (${updated.name} - ${updated.nim}) disimpan!`);
  };

  // Event Handlers: Proyek Portofolio
  const handleAddProject = (formData: NewProjectFormData): void => {
    const techList = formData.techStackInput
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    const highlightsList = formData.highlightsInput
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean);

    const newProject: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: formData.title.trim(),
      category: formData.category,
      status: formData.status,
      description: formData.description.trim(),
      techStack: techList.length > 0 ? techList : ['React', 'Vite'],
      highlights: highlightsList,
      demoUrl: formData.demoUrl.trim() || './',
      repoUrl: formData.repoUrl.trim() || profile.githubUrl,
      year: formData.year.trim() || '2026',
      isFeatured: formData.isFeatured,
    };

    setProjects((prev) => [newProject, ...prev]);
    setShowAddProjectForm(false);
    showToast(`Proyek "${newProject.title}" berhasil ditambahkan!`);
  };

  const handleToggleProjectStatus = (id: string): void => {
    setProjects((prev) =>
      prev.map((proj) =>
        proj.id === id
          ? {
              ...proj,
              status:
                proj.status === 'Selesai' ? 'Dalam Pengembangan' : 'Selesai',
            }
          : proj
      )
    );
    showToast('Status pengerjaan proyek berhasil diperbarui!');
  };

  const handleToggleProjectFeatured = (id: string): void => {
    setProjects((prev) =>
      prev.map((proj) =>
        proj.id === id ? { ...proj, isFeatured: !proj.isFeatured } : proj
      )
    );
    showToast('Status proyek unggulan berhasil diperbarui!');
  };

  const handleDeleteProject = (id: string): void => {
    const target = projects.find((p) => p.id === id);
    if (!target) return;
    if (
      !window.confirm(`Apakah Anda yakin ingin menghapus proyek "${target.title}"?`)
    ) {
      return;
    }
    setProjects((prev) => prev.filter((p) => p.id !== id));
    showToast(`Proyek "${target.title}" telah dihapus.`);
  };

  // Event Handlers: Keahlian (Skills)
  const handleAddSkill = (
    name: string,
    category: SkillCategory,
    level: SkillLevel,
    percentage: number
  ): void => {
    const newSkill: SkillItem = {
      id: `skill-${Date.now()}`,
      name,
      category,
      level,
      percentage,
    };
    setSkills((prev) => [...prev, newSkill]);
    showToast(`Keahlian "${name}" berhasil ditambahkan!`);
  };

  const handleDeleteSkill = (id: string): void => {
    setSkills((prev) => prev.filter((s) => s.id !== id));
    showToast('Keahlian telah dihapus dari daftar.');
  };

  // Event Handler: Reset seluruh data ke default awal
  const handleResetData = (): void => {
    if (
      !window.confirm(
        'Kembalikan data profil, proyek portofolio, dan keahlian ke data contoh awal?'
      )
    ) {
      return;
    }
    setProfile(INITIAL_PROFILE);
    setProjects(INITIAL_PROJECTS);
    setSkills(INITIAL_SKILLS);
    showToast('Data berhasil dikembalikan ke pengaturan awal.');
  };

  const showProfileSection =
    activeSection === 'semua' || activeSection === 'profil';
  const showProjectsSection =
    activeSection === 'semua' || activeSection === 'proyek';
  const showSkillsSection =
    activeSection === 'semua' || activeSection === 'keahlian';

  return (
    <div className={`app-shell ${darkMode ? 'theme-dark' : 'theme-light'}`}>
      {/* Komponen 1: Navbar */}
      <Navbar
        profile={profile}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
      />

      {/* Conditional Rendering: Toast Notification */}
      {toastMessage && (
        <div className="toast-notification" role="status">
          <span>✅ {toastMessage}</span>
        </div>
      )}

      <main className="container main-container">
        {/* Conditional Rendering: Seksi Profil & Statistik Mahasiswa */}
        {showProfileSection && (
          <>
            {/* Komponen 2: HeroProfile */}
            <HeroProfile
              profile={profile}
              onUpdateProfile={handleUpdateProfile}
              onJumpToProjects={() => setActiveSection('proyek')}
            />

            {/* List Rendering dengan Reusable Component 3: StatCard */}
            <section
              className="stats-grid"
              aria-label="Ringkasan Statistik Portofolio"
            >
              {statCards.map((item) => (
                <StatCard
                  key={item.label}
                  icon={item.icon}
                  label={item.label}
                  value={item.value}
                  helperText={item.helperText}
                  accent={item.accent}
                />
              ))}
            </section>
          </>
        )}

        {/* Conditional Rendering: Seksi Daftar Proyek Portofolio */}
        {showProjectsSection && (
          <section
            className="projects-section"
            aria-label="Daftar Proyek Portofolio"
          >
            {/* Reusable Component 4: SectionHeader */}
            <SectionHeader
              badgeText="Portofolio Karya"
              badgeVariant="primary"
              title="🚀 Proyek & Aplikasi yang Dikembangkan"
              subtitle="Kelola daftar proyek kuliah dan aplikasi web: cari, filter kategori, ubah status pengerjaan, atau tambahkan proyek baru."
              action={
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setShowAddProjectForm((prev) => !prev)}
                >
                  {showAddProjectForm
                    ? '✖ Tutup Form Proyek'
                    : '➕ Tambah Proyek Baru'}
                </button>
              }
            />

            {/* Conditional Rendering: Komponen 5 (ProjectForm) */}
            {showAddProjectForm && (
              <ProjectForm
                onAddProject={handleAddProject}
                onCancel={() => setShowAddProjectForm(false)}
              />
            )}

            {/* Panel Pencarian & Filter Interaktif */}
            <div className="card filter-toolbar">
              <div className="search-input-wrap">
                <input
                  type="search"
                  placeholder="🔍 Cari nama proyek, deskripsi, atau teknologi (misal: React, Vite, API)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Cari proyek portofolio"
                />
              </div>

              <div className="filter-controls-row">
                {/* List Rendering: Filter Kategori */}
                <div className="category-pills" role="tablist">
                  {CATEGORY_TABS.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`tab-pill ${
                        categoryFilter === cat ? 'tab-pill-active' : ''
                      }`}
                      onClick={() => setCategoryFilter(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="secondary-filters">
                  <select
                    value={statusFilter}
                    onChange={(e) =>
                      setStatusFilter(e.target.value as FilterStatus)
                    }
                    aria-label="Filter Status Proyek"
                  >
                    {STATUS_TABS.map((status) => (
                      <option key={status} value={status}>
                        Status: {status}
                      </option>
                    ))}
                  </select>

                  <label className="featured-toggle-label">
                    <input
                      type="checkbox"
                      checked={onlyFeatured}
                      onChange={(e) => setOnlyFeatured(e.target.checked)}
                    />
                    <span>⭐ Hanya Unggulan</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Conditional Rendering & List Rendering dengan Reusable Component 6 (ProjectCard) */}
            {filteredProjects.length === 0 ? (
              <div className="card empty-state">
                <div className="empty-icon">📂</div>
                <h3>Tidak Ada Proyek yang Sesuai Filter</h3>
                <p>
                  Coba ubah kata kunci pencarian atau reset filter kategori, atau
                  klik tombol <strong>Tambah Proyek Baru</strong> di atas.
                </p>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setSearchQuery('');
                    setCategoryFilter('Semua');
                    setStatusFilter('Semua');
                    setOnlyFeatured(false);
                  }}
                >
                  🔄 Reset Filter Pencarian
                </button>
              </div>
            ) : (
              <div className="projects-grid">
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onToggleStatus={handleToggleProjectStatus}
                    onToggleFeatured={handleToggleProjectFeatured}
                    onDelete={handleDeleteProject}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* Conditional Rendering: Komponen 7 (SkillSection) */}
        {showSkillsSection && (
          <SkillSection
            skills={skills}
            onAddSkill={handleAddSkill}
            onDeleteSkill={handleDeleteSkill}
          />
        )}
      </main>

      {/* Komponen 8: Footer */}
      <Footer profile={profile} onResetData={handleResetData} />
    </div>
  );
}

export default App;
