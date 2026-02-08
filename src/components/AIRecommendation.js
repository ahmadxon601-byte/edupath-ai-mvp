"use client";

import Link from "next/link";
import styles from "./AIRecommendation.module.css";

export default function AIRecommendation() {
  return (
    <div className={styles.card}>
      <div className={styles.content}>
        <span className={styles.tag}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
          </svg>
          AI TAVSIYA
        </span>
        <h3 className={styles.title}>HTML asoslari testi</h3>
        <p className={styles.desc}>
          Sizning progress tahlilingiz shuni ko'rsatadiki, web-development bo'limiga o'tishga tayyorsiz.
        </p>
      </div>
      <Link href="/quiz/1" className={styles.btn}>
        Boshlash
      </Link>
    </div>
  );
}
