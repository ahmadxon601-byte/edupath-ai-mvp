"use client";

import styles from "./StatsCards.module.css";

const STATS = [
  {
    id: "hours",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    label: "O'rganilgan soatlar",
    value: "12 soat",
    color: "#4F7DF3",
  },
  {
    id: "lessons",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    ),
    label: "Tugallangan darslar",
    value: "18 ta",
    color: "#10B981",
  },
  {
    id: "score",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
        <polyline points="17 6 23 6 23 12" />
      </svg>
    ),
    label: "O'rtacha natija",
    value: "74%",
    color: "#F59E0B",
  },
  {
    id: "streak",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    label: "Ketma-ketlik",
    value: "5 kun",
    color: "#EF4444",
  },
];

export default function StatsCards() {
  return (
    <div className={styles.grid}>
      {STATS.map((stat) => (
        <div key={stat.id} className={styles.card}>
          <div
            className={styles.icon}
            style={{ backgroundColor: `${stat.color}15`, color: stat.color }}
          >
            {stat.icon}
          </div>
          <div className={styles.content}>
            <span className={styles.label}>{stat.label}</span>
            <span className={styles.value}>{stat.value}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
