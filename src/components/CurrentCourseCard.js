"use client";

import Link from "next/link";
import styles from "./CurrentCourseCard.module.css";

export default function CurrentCourseCard() {
  return (
    <div className={styles.card}>
      <div className={styles.image}>
        <div className={styles.imagePlaceholder}>
          <span>AI</span>
        </div>
      </div>
      <div className={styles.content}>
        <span className={styles.tag}>HOZIRGI KURS</span>
        <h2 className={styles.title}>Sun'iy intellekt asoslari</h2>

        <div className={styles.progressSection}>
          <div className={styles.progressHeader}>
            <span className={styles.progressLabel}>O'zlashtirish darajasi</span>
            <span className={styles.progressValue}>72%</span>
          </div>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: "72%" }} />
          </div>
          <span className={styles.progressHint}>Yana 12 ta dars qoldi</span>
        </div>
      </div>
      <div className={styles.action}>
        <Link href="/quiz/1" className={styles.continueBtn}>
          Davom ettirish
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
