"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./results.module.css";

const RESULTS = [
    {
        id: 1,
        title: "Kiberxavfsizlik asoslari",
        date: "15.10.2023",
        score: 92,
        maxScore: 100,
        status: "passed",
        color: "#10B981",
    },
    {
        id: 2,
        title: "Python dasturlash: Advanced",
        date: "12.10.2023",
        score: 88,
        maxScore: 100,
        status: "passed",
        color: "#F59E0B",
    },
    {
        id: 3,
        title: "Sun'iy intellekt va Data Science",
        date: "05.10.2023",
        score: 45,
        maxScore: 100,
        status: "failed",
        color: "#8B5CF6",
    },
    {
        id: 4,
        title: "UI/UX Dizayn Masterclass",
        date: "28.09.2023",
        score: 96,
        maxScore: 100,
        status: "passed",
        color: "#3B82F6",
    },
];

const STATS = {
    averageScore: 80.2,
    totalTests: 24,
    certificates: 12,
};

export default function ResultsPage() {
    const [activeTab, setActiveTab] = useState("completed");

    const filteredResults = RESULTS.filter((result) => {
        if (activeTab === "completed") return result.status === "passed";
        return result.status === "failed";
    });

    return (
        <div className={styles.page}>
            {/* Tabs */}
            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${activeTab === "completed" ? styles.active : ""}`}
                    onClick={() => setActiveTab("completed")}
                >
                    Tugallangan
                </button>
                <button
                    className={`${styles.tab} ${activeTab === "incomplete" ? styles.active : ""}`}
                    onClick={() => setActiveTab("incomplete")}
                >
                    Tugallanmagan
                </button>
            </div>

            {/* Results Table */}
            <div className={styles.tableCard}>
                <div className={styles.tableHeader}>
                    <span className={styles.colName}>KURS NOMI</span>
                    <span className={styles.colDate}>SANA</span>
                    <span className={styles.colScore}>BALL</span>
                    <span className={styles.colStatus}>HOLAT</span>
                    <span className={styles.colAction}></span>
                </div>

                <div className={styles.tableBody}>
                    {filteredResults.map((result) => (
                        <div key={result.id} className={styles.row}>
                            <div className={styles.cellName}>
                                <div className={styles.icon} style={{ backgroundColor: result.color }}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                    </svg>
                                </div>
                                <span className={styles.title}>{result.title}</span>
                            </div>
                            <span className={styles.cellDate}>{result.date}</span>
                            <span className={styles.cellScore}>
                                <strong>{result.score}</strong> / {result.maxScore}
                            </span>
                            <span className={styles.cellStatus}>
                                <span className={`${styles.badge} ${result.status === "passed" ? styles.passed : styles.failed}`}>
                                    {result.status === "passed" ? "O'TDI" : "O'TMADI"}
                                </span>
                            </span>
                            <span className={styles.cellAction}>
                                <Link href={`/results/${result.id}`} className={styles.viewBtn}>
                                    Ko'rib chiqish
                                </Link>
                            </span>
                        </div>
                    ))}

                    {filteredResults.length === 0 && (
                        <div className={styles.empty}>
                            <p>Hozircha natijalar yo'q</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Stats Cards */}
            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <div className={styles.statIcon} style={{ backgroundColor: "#FEF3C7" }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#F59E0B">
                            <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                        </svg>
                    </div>
                    <div className={styles.statContent}>
                        <span className={styles.statLabel}>O'RTACHA BALL</span>
                        <span className={styles.statValue}>{STATS.averageScore}</span>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={styles.statIcon} style={{ backgroundColor: "#DBEAFE" }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#3B82F6">
                            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                        </svg>
                    </div>
                    <div className={styles.statContent}>
                        <span className={styles.statLabel}>UMUMIY TESTLAR</span>
                        <span className={styles.statValue}>{STATS.totalTests} ta</span>
                    </div>
                </div>

                <div className={styles.statCard}>
                    <div className={styles.statIcon} style={{ backgroundColor: "#F3E8FF" }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#8B5CF6">
                            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
                        </svg>
                    </div>
                    <div className={styles.statContent}>
                        <span className={styles.statLabel}>SERTIFIKATLAR</span>
                        <span className={styles.statValue}>{STATS.certificates} ta</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
