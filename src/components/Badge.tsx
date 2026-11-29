import React from 'react';

export type BadgeVariant =
  | 'primary'
  | 'success'
  | 'warning'
  | 'info'
  | 'neutral'
  | 'featured';

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  icon?: string;
}

/**
 * Reusable Component: Badge
 * Digunakan kembali di berbagai komponen (HeroProfile, ProjectCard, SkillSection, Navbar)
 * untuk menampilkan kategori, status proyek, NIM, maupun tag teknologi melalui Props.
 */
export function Badge({
  label,
  variant = 'neutral',
  icon,
}: BadgeProps): React.JSX.Element {
  return (
    <span className={`ui-badge ui-badge-${variant}`}>
      {icon && (
        <span className="ui-badge-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      <span>{label}</span>
    </span>
  );
}
