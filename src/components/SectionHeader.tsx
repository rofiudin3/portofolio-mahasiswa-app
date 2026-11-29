import React from 'react';
import { Badge, BadgeVariant } from './Badge';

interface SectionHeaderProps {
  badgeText: string;
  badgeVariant?: BadgeVariant;
  title: string;
  subtitle: string;
  action?: React.ReactNode;
}

/**
 * Reusable Component: SectionHeader
 * Digunakan untuk memberikan header yang konsisten pada setiap bagian halaman
 * (Profil, Proyek Portofolio, dan Keahlian Mahasiswa).
 */
export function SectionHeader({
  badgeText,
  badgeVariant = 'primary',
  title,
  subtitle,
  action,
}: SectionHeaderProps): React.JSX.Element {
  return (
    <div className="section-header">
      <div className="section-header-text">
        <Badge label={badgeText} variant={badgeVariant} />
        <h2 className="section-title">{title}</h2>
        <p className="section-subtitle">{subtitle}</p>
      </div>
      {action && <div className="section-header-action">{action}</div>}
    </div>
  );
}
