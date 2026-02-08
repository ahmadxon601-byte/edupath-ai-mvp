"use client";

import Link from "next/link";
import styles from "./RecentActivities.module.css";

const ACTIVITIES = [
  {
    id: 1,
    type: "test",
    title: "Python Basics Test",
    time: "Bugun, 14:20",
    result: "85% natija",
    href: "/results/1",
    color: "#4F7DF3",
  },
  {
    id: 2,
    type: "lesson",
    title: "Neural Networks dars-1",
    time: "Kecha, 18:05",
    result: "Yakunlandi",
    href: "/lesson/L011",
    color: "#EF4444",
  },
  {
    id: 3,
    type: "quiz",
    title: "Algoritmlar Kirish",
    time: "2 kun oldin",
    result: "72% natija",
    href: "/results/2",
    color: "#F59E0B",
  },
];

const icons = {
  test: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  ),
  lesson: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  ),
  quiz: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
};

export default function RecentActivities() {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3 className={styles.title}>Oxirgi harakatlar</h3>
        <Link href="/results" className={styles.link}>
          Hammasini ko'rish
        </Link>
      </div>

      <div className={styles.list}>
        {ACTIVITIES.map((activity) => (
          <div key={activity.id} className={styles.item}>
            <div
              className={styles.icon}
              style={{ backgroundColor: `${activity.color}15`, color: activity.color }}
            >
              {icons[activity.type]}
            </div>
            <div className={styles.info}>
              <span className={styles.itemTitle}>{activity.title}</span>
              <span className={styles.meta}>
                {activity.time} • {activity.result}
              </span>
            </div>
            <Link href={activity.href} className={styles.action}>
              Ko'rib chiqish
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
