"use client";

import { useState } from "react";
import styles from "./analytics.module.css";

const STATS = [
    {
        id: 1,
        label: "O'rtacha natija",
        value: "84%",
        change: "+5%",
        positive: true,
        icon: "chart",
        color: "#3B82F6",
    },
    {
        id: 2,
        label: "Tugallangan testlar",
        value: "12 ta",
        change: "-2%",
        positive: false,
        icon: "tests",
        color: "#10B981",
    },
    {
        id: 3,
        label: "O'qish vaqti",
        value: "12.5",
        unit: "soat",
        change: "+1.2s",
        positive: true,
        icon: "clock",
        color: "#F59E0B",
    },
    {
        id: 4,
        label: "Eng zaif mavzu",
        value: "JavaScript",
        icon: "warning",
        color: "#EF4444",
    },
];

const CHART_DATA = [
    { day: "DUSH", value: 45, user: 45, avg: 40 },
    { day: "SESH", value: 60, user: 60, avg: 45 },
    { day: "CHOR", value: 55, user: 55, avg: 50 },
    { day: "PAY", value: 50, user: 50, avg: 48 },
    { day: "JUM", value: 80, user: 80, avg: 55 },
    { day: "SHAN", value: 65, user: 65, avg: 52 },
];

const TIME_STATS = [
    { label: "Eng tez javob", value: "12 sek", color: "#10B981", icon: "bolt" },
    { label: "O'rtacha vaqt", value: "45 sek", color: "#F59E0B", icon: "clock" },
    { label: "Eng sekin javob", value: "3.2 daq", color: "#EF4444", icon: "slow" },
];

const TOPICS = [
    { name: "TypeScript", status: "strong", type: "Kuchli" },
    { name: "JavaScript DOM", status: "weak", type: "Zaif" },
    { name: "NodeJS Basics", status: "weak", type: "Zaif" },
];

const PROGRESS_DATA = [
    { name: "HTML / CSS Arhitektura", progress: 92 },
    { name: "React Hooks & State Management", progress: 78 },
    { name: "JavaScript Fundamentals", progress: 65 },
    { name: "TypeScript Basics", progress: 88 },
];

export default function AnalyticsPage() {
    const [period, setPeriod] = useState("Hafta");

    const maxChartValue = Math.max(...CHART_DATA.map(d => d.value));

    return (
        <div className={styles.page}>
            {/* Filters */}
            <div className={styles.filters}>
                <button className={styles.filterBtn}>
                    DAVR
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="6 9 12 15 18 9" />
                    </svg>
                </button>
                <button className={styles.filterBtn}>
                    MAVZU
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="6 9 12 15 18 9" />
                    </svg>
                </button>
                <button className={styles.filterBtn}>
                    DARAJA
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="6 9 12 15 18 9" />
                    </svg>
                </button>
                <button className={styles.sortBtn}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="4" y1="6" x2="16" y2="6" />
                        <line x1="4" y1="12" x2="12" y2="12" />
                        <line x1="4" y1="18" x2="8" y2="18" />
                    </svg>
                    Saralash
                </button>
            </div>

            {/* Stats Cards */}
            <div className={styles.statsGrid}>
                {STATS.map((stat) => (
                    <div key={stat.id} className={styles.statCard}>
                        <div className={styles.statIcon} style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
                            {stat.icon === "chart" && (
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                                    <polyline points="17 6 23 6 23 12" />
                                </svg>
                            )}
                            {stat.icon === "tests" && (
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z" />
                                </svg>
                            )}
                            {stat.icon === "clock" && (
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                                </svg>
                            )}
                            {stat.icon === "warning" && (
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
                                </svg>
                            )}
                        </div>
                        <div className={styles.statContent}>
                            <span className={styles.statLabel}>{stat.label}</span>
                            <div className={styles.statValueRow}>
                                <span className={styles.statValue}>
                                    {stat.value}
                                    {stat.unit && <span className={styles.statUnit}> {stat.unit}</span>}
                                </span>
                                {stat.change && (
                                    <span className={`${styles.statChange} ${stat.positive ? styles.positive : styles.negative}`}>
                                        {stat.change}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content Grid */}
            <div className={styles.mainGrid}>
                {/* Left Column */}
                <div className={styles.leftColumn}>
                    {/* Chart Card */}
                    <div className={styles.chartCard}>
                        <div className={styles.chartHeader}>
                            <h3>Aniqlik vaqt bo'yicha</h3>
                            <div className={styles.chartLegend}>
                                <span className={styles.legendItem}>
                                    <span className={styles.legendDot} style={{ backgroundColor: "#3B82F6" }}></span>
                                    Siz
                                </span>
                                <span className={styles.legendItem}>
                                    <span className={styles.legendDot} style={{ backgroundColor: "#94A3B8" }}></span>
                                    O'rtacha
                                </span>
                            </div>
                        </div>
                        <div className={styles.chart}>
                            {CHART_DATA.map((item, index) => (
                                <div key={index} className={styles.chartBar}>
                                    <div
                                        className={styles.bar}
                                        style={{ height: `${(item.value / maxChartValue) * 100}%` }}
                                    ></div>
                                    <span className={styles.barLabel}>{item.day}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Progress Card */}
                    <div className={styles.progressCard}>
                        <h3>Mavzular bo'yicha o'zlashtirish</h3>
                        <div className={styles.progressList}>
                            {PROGRESS_DATA.map((item, index) => (
                                <div key={index} className={styles.progressItem}>
                                    <div className={styles.progressHeader}>
                                        <span className={styles.progressName}>{item.name}</span>
                                        <span className={styles.progressPercent}>{item.progress}%</span>
                                    </div>
                                    <div className={styles.progressBar}>
                                        <div
                                            className={styles.progressFill}
                                            style={{ width: `${item.progress}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className={styles.rightColumn}>
                    {/* Time Stats Card */}
                    <div className={styles.timeCard}>
                        <h3>Savolga ketgan vaqt</h3>
                        <div className={styles.timeList}>
                            {TIME_STATS.map((item, index) => (
                                <div key={index} className={styles.timeItem}>
                                    <div className={styles.timeIcon} style={{ backgroundColor: `${item.color}15`, color: item.color }}>
                                        {item.icon === "bolt" && (
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M7 2v11h3v9l7-12h-4l4-8z" />
                                            </svg>
                                        )}
                                        {item.icon === "clock" && (
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                                            </svg>
                                        )}
                                        {item.icon === "slow" && (
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                            </svg>
                                        )}
                                    </div>
                                    <div className={styles.timeContent}>
                                        <span className={styles.timeLabel}>{item.label}</span>
                                        <span className={styles.timeValue}>{item.value}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Topics Card */}
                    <div className={styles.topicsCard}>
                        <h3>Kuchli va zaif mavzular</h3>
                        <div className={styles.topicsList}>
                            {TOPICS.map((topic, index) => (
                                <div key={index} className={`${styles.topicItem} ${styles[topic.status]}`}>
                                    <div className={styles.topicIcon}>
                                        {topic.status === "strong" ? (
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                            </svg>
                                        ) : (
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" />
                                            </svg>
                                        )}
                                    </div>
                                    <span className={styles.topicName}>{topic.name}</span>
                                    <span className={styles.topicBadge}>{topic.type}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
