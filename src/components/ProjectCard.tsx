import React, { useState } from 'react';
import { ProjectItem } from '../types/portfolio';
import { Badge } from './Badge';

interface ProjectCardProps {
  project: ProjectItem;
  onToggleStatus: (id: string) => void;
  onToggleFeatured: (id: string) => void;
  onDelete: (id: string) => void;
}

/**
 * Reusable Component: ProjectCard
 * Menerima objek `project` dan callback event handler melalui Props.
 * Menerapkan State lokal (showHighlights), Conditional Rendering, List Rendering (techStack & highlights),
 * serta Event Handling untuk mengubah status proyek, menandai unggulan, dan menghapus proyek.
 */
export function ProjectCard({
  project,
  onToggleStatus,
  onToggleFeatured,
  onDelete,
}: ProjectCardProps): React.JSX.Element {
  const [showHighlights, setShowHighlights] = useState<boolean>(false);

  const isDone = project.status === 'Selesai';

  return (
    <article
      className={`card project-card ${
        project.isFeatured ? 'project-card-featured' : ''
      }`}
    >
      <div className="project-card-header">
        <div className="project-badges">
          <Badge label={project.category} variant="info" />
          <Badge label={project.year} variant="neutral" icon="🗓️" />
          {project.isFeatured && (
            <Badge label="Unggulan" variant="featured" icon="⭐" />
          )}
        </div>

        <Badge
          label={isDone ? 'Selesai' : 'Dalam Pengembangan'}
          variant={isDone ? 'success' : 'warning'}
          icon={isDone ? '✓' : '⏳'}
        />
      </div>

      <h3 className="project-title">{project.title}</h3>
      <p className="project-description">{project.description}</p>

      {/* List Rendering 1: Menampilkan daftar Tech Stack menggunakan .map() dan key */}
      <div className="tech-stack-list" aria-label="Teknologi yang digunakan">
        {project.techStack.map((tech) => (
          <span key={`${project.id}-${tech}`} className="tech-chip">
            {tech}
          </span>
        ))}
      </div>

      {/* Fitur Interaktif: Menampilkan atau menyembunyikan informasi detail fitur proyek */}
      {project.highlights.length > 0 && (
        <div className="project-highlights-wrapper">
          <button
            type="button"
            className="btn-toggle-detail"
            onClick={() => setShowHighlights((prev) => !prev)}
          >
            {showHighlights
              ? '▲ Sembunyikan Rincian Fitur'
              : `▼ Lihat Rincian Fitur (${project.highlights.length})`}
          </button>

          {/* Conditional Rendering + List Rendering */}
          {showHighlights && (
            <ul className="project-highlights-list">
              {project.highlights.map((point, index) => (
                <li key={`${project.id}-hl-${index}`}>{point}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="project-card-footer">
        <div className="project-links">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-outline-primary"
            >
              🔗 Demo / App
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-sm btn-outline"
            >
              💻 Source Code
            </a>
          )}
        </div>

        <div className="project-actions">
          <button
            type="button"
            className={`btn btn-sm ${isDone ? 'btn-warning' : 'btn-success'}`}
            onClick={() => onToggleStatus(project.id)}
            title="Ubah Status Proyek"
          >
            {isDone ? '⏳ Set Pengembangan' : '✓ Tandai Selesai'}
          </button>

          <button
            type="button"
            className="btn btn-sm btn-star"
            onClick={() => onToggleFeatured(project.id)}
            title={
              project.isFeatured
                ? 'Hapus dari Proyek Unggulan'
                : 'Tandai sebagai Proyek Unggulan'
            }
          >
            {project.isFeatured ? '★' : '☆'}
          </button>

          <button
            type="button"
            className="btn btn-sm btn-danger"
            onClick={() => onDelete(project.id)}
            title="Hapus Proyek"
          >
            🗑️ Hapus
          </button>
        </div>
      </div>
    </article>
  );
}
