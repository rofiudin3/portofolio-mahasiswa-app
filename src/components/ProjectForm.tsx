import React, { useState } from 'react';
import {
  NewProjectFormData,
  ProjectCategory,
  ProjectStatus,
} from '../types/portfolio';

interface ProjectFormProps {
  onAddProject: (formData: NewProjectFormData) => void;
  onCancel: () => void;
}

const CATEGORIES: ProjectCategory[] = ['Web App', 'UI/UX', 'Mobile', 'Backend'];
const STATUS_OPTIONS: ProjectStatus[] = ['Selesai', 'Dalam Pengembangan'];

const INITIAL_FORM: NewProjectFormData = {
  title: '',
  category: 'Web App',
  status: 'Selesai',
  description: '',
  techStackInput: 'React, TypeScript, Vite, CSS',
  highlightsInput:
    'Antarmuka responsif berbasis komponen\nIntegrasi state dan props React',
  demoUrl: './',
  repoUrl: 'https://github.com/rofiudin3',
  year: '2026',
  isFeatured: false,
};

/**
 * Component: ProjectForm
 * Formulir interaktif untuk menambahkan data proyek portofolio baru.
 * Menerapkan useState, Event Handling (onChange, onSubmit), dan Conditional Rendering (pesan validasi).
 */
export function ProjectForm({
  onAddProject,
  onCancel,
}: ProjectFormProps): React.JSX.Element {
  const [formData, setFormData] = useState<NewProjectFormData>(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim()) {
      setErrorMsg('Judul proyek dan deskripsi proyek wajib diisi!');
      return;
    }

    setErrorMsg('');
    onAddProject(formData);
    setFormData(INITIAL_FORM);
  };

  return (
    <div className="card project-form-card">
      <div className="project-form-header">
        <h3>➕ Tambah Proyek Portofolio Baru</h3>
        <p>
          Tambahkan karya aplikasi web, desain UI/UX, atau proyek kuliah baru ke
          dalam daftar portofolio.
        </p>
      </div>

      {errorMsg && <div className="alert-error">{errorMsg}</div>}

      <form onSubmit={handleSubmit} className="project-form">
        <div className="form-grid-3">
          <div className="form-group">
            <label htmlFor="proj-title">Judul Proyek *</label>
            <input
              id="proj-title"
              type="text"
              placeholder="Contoh: Aplikasi Katalog Kampus React"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="proj-category">Kategori Proyek</label>
            <select
              id="proj-category"
              value={formData.category}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  category: e.target.value as ProjectCategory,
                })
              }
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="proj-status">Status Pengerjaan</label>
            <select
              id="proj-status"
              value={formData.status}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  status: e.target.value as ProjectStatus,
                })
              }
            >
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="proj-desc">Deskripsi Proyek *</label>
          <textarea
            id="proj-desc"
            rows={2}
            placeholder="Jelaskan tujuan, fitur utama, dan manfaat proyek..."
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            required
          />
        </div>

        <div className="form-grid-3">
          <div className="form-group">
            <label htmlFor="proj-tech">
              Teknologi (pisahkan dengan koma)
            </label>
            <input
              id="proj-tech"
              type="text"
              placeholder="React, Vite, TypeScript, CSS"
              value={formData.techStackInput}
              onChange={(e) =>
                setFormData({ ...formData, techStackInput: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <label htmlFor="proj-demo">URL Demo / Aplikasi React</label>
            <input
              id="proj-demo"
              type="text"
              placeholder="https://... atau ./"
              value={formData.demoUrl}
              onChange={(e) =>
                setFormData({ ...formData, demoUrl: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <label htmlFor="proj-year">Tahun Pembuatan</label>
            <input
              id="proj-year"
              type="text"
              placeholder="2026"
              value={formData.year}
              onChange={(e) =>
                setFormData({ ...formData, year: e.target.value })
              }
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="proj-highlights">
            Rincian Fitur Unggulan (satu poin per baris)
          </label>
          <textarea
            id="proj-highlights"
            rows={2}
            value={formData.highlightsInput}
            onChange={(e) =>
              setFormData({ ...formData, highlightsInput: e.target.value })
            }
          />
        </div>

        <div className="form-checkbox-row">
          <input
            id="proj-featured"
            type="checkbox"
            checked={formData.isFeatured}
            onChange={(e) =>
              setFormData({ ...formData, isFeatured: e.target.checked })
            }
          />
          <label htmlFor="proj-featured">
            ⭐ Tandai sebagai Proyek Unggulan (Featured Project)
          </label>
        </div>

        <div className="form-actions-row">
          <button type="submit" className="btn btn-primary">
            ✅ Simpan Proyek Baru
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
          >
            Batal
          </button>
        </div>
      </form>
    </div>
  );
}
