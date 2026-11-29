import React from 'react';

export type StatAccent = 'indigo' | 'emerald' | 'amber' | 'sky';

export interface StatCardProps {
  icon: string;
  label: string;
  value: string | number;
  helperText: string;
  accent?: StatAccent;
}

/**
 * Reusable Component: StatCard
 * Menerima data statistik melalui Props dari parent component dan dapat digunakan
 * berulang kali untuk menampilkan metrik akademik maupun portofolio mahasiswa.
 */
export function StatCard({
  icon,
  label,
  value,
  helperText,
  accent = 'indigo',
}: StatCardProps): React.JSX.Element {
  return (
    <article className={`stat-card stat-accent-${accent}`}>
      <div className="stat-card-top">
        <span className="stat-label">{label}</span>
        <span className="stat-icon" aria-hidden="true">
          {icon}
        </span>
      </div>
      <strong className="stat-value">{value}</strong>
      <span className="stat-helper">{helperText}</span>
    </article>
  );
}
