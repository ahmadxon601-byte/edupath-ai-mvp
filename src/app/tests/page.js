"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./tests.module.css";

const TOPICS = ["Barchasi", "Dasturlash", "Dizayn", "Marketing", "Kiberxavfsizlik"];
const LEVELS = ["Barchasi", "Boshlang'ich", "O'rtacha", "Yuqori"];
const TIMES = ["Barchasi", "15 min", "20 min", "25 min", "30 min", "45 min"];

const TESTS = [
    {
        id: 1,
        title: "HTML asoslari testi",
        questions: 20,
        time: "15 min",
        level: "O'rtacha",
        image: null,
        color: "#10B981",
    },
    {
        id: 2,
        title: "Kiberxavfsizlik kirish imtihoni",
        questions: 30,
        time: "25 min",
        level: "Yuqori",
        image: null,
        color: "#3B82F6",
    },
    {
        id: 3,
        title: "UI/UX Dizayn: Figma ko'nikmalari",
        questions: 15,
        time: "20 min",
        level: "Boshlang'ich",
        image: null,
        color: "#8B5CF6",
    },
    {
        id: 4,
        title: "Python: Algoritmlar va Ma'lumotlar",
        questions: 25,
        time: "30 min",
        level: "O'rtacha",
        image: null,
        color: "#06B6D4",
    },
    {
        id: 5,
        title: "Raqamli Marketing: SEO strategiyalari",
        questions: 20,
        time: "15 min",
        level: "O'rtacha",
        image: null,
        color: "#F59E0B",
    },
    {
        id: 6,
        title: "React JS: Komponentlar va Hooklar",
        questions: 40,
        time: "45 min",
        level: "Yuqori",
        image: null,
        color: "#EF4444",
    },
];

export default function TestsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedTopic, setSelectedTopic] = useState("Barchasi");
    const [selectedLevel, setSelectedLevel] = useState("Barchasi");
    const [selectedTime, setSelectedTime] = useState("Barchasi");
    const [showTopicDropdown, setShowTopicDropdown] = useState(false);
    const [showLevelDropdown, setShowLevelDropdown] = useState(false);
    const [showTimeDropdown, setShowTimeDropdown] = useState(false);

    const filteredTests = TESTS.filter((test) => {
        const matchesSearch = test.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesLevel = selectedLevel === "Barchasi" || test.level === selectedLevel;
        const matchesTime = selectedTime === "Barchasi" || test.time === selectedTime;
        return matchesSearch && matchesLevel && matchesTime;
    });

    return (
        <div className={styles.page}>
            {/* Filters */}
            <div className={styles.filters}>
                <div className={styles.searchBox}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Mavzu bo'yicha qidiring..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>

                {/* Topic Filter */}
                <div className={styles.dropdown}>
                    <button
                        className={styles.dropdownBtn}
                        onClick={() => {
                            setShowTopicDropdown(!showTopicDropdown);
                            setShowLevelDropdown(false);
                            setShowTimeDropdown(false);
                        }}
                    >
                        MAVZU
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="6 9 12 15 18 9" />
                        </svg>
                    </button>
                    {showTopicDropdown && (
                        <div className={styles.dropdownMenu}>
                            {TOPICS.map((topic) => (
                                <button
                                    key={topic}
                                    className={`${styles.dropdownItem} ${selectedTopic === topic ? styles.active : ""}`}
                                    onClick={() => {
                                        setSelectedTopic(topic);
                                        setShowTopicDropdown(false);
                                    }}
                                >
                                    {topic}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Level Filter */}
                <div className={styles.dropdown}>
                    <button
                        className={styles.dropdownBtn}
                        onClick={() => {
                            setShowLevelDropdown(!showLevelDropdown);
                            setShowTopicDropdown(false);
                            setShowTimeDropdown(false);
                        }}
                    >
                        DARAJA
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="6 9 12 15 18 9" />
                        </svg>
                    </button>
                    {showLevelDropdown && (
                        <div className={styles.dropdownMenu}>
                            {LEVELS.map((level) => (
                                <button
                                    key={level}
                                    className={`${styles.dropdownItem} ${selectedLevel === level ? styles.active : ""}`}
                                    onClick={() => {
                                        setSelectedLevel(level);
                                        setShowLevelDropdown(false);
                                    }}
                                >
                                    {level}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Time Filter */}
                <div className={styles.dropdown}>
                    <button
                        className={styles.dropdownBtn}
                        onClick={() => {
                            setShowTimeDropdown(!showTimeDropdown);
                            setShowTopicDropdown(false);
                            setShowLevelDropdown(false);
                        }}
                    >
                        VAQT
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="6 9 12 15 18 9" />
                        </svg>
                    </button>
                    {showTimeDropdown && (
                        <div className={styles.dropdownMenu}>
                            {TIMES.map((time) => (
                                <button
                                    key={time}
                                    className={`${styles.dropdownItem} ${selectedTime === time ? styles.active : ""}`}
                                    onClick={() => {
                                        setSelectedTime(time);
                                        setShowTimeDropdown(false);
                                    }}
                                >
                                    {time}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <button className={styles.sortBtn}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="4" y1="6" x2="16" y2="6" />
                        <line x1="4" y1="12" x2="12" y2="12" />
                        <line x1="4" y1="18" x2="8" y2="18" />
                    </svg>
                    Saralash
                </button>
            </div>

            {/* Test List */}
            <div className={styles.list}>
                {filteredTests.map((test) => (
                    <div key={test.id} className={styles.card}>
                        <div className={styles.cardImage} style={{ backgroundColor: test.color }}>
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="white" opacity="0.9">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <polyline points="14 2 14 8 20 8" fill="none" stroke="white" strokeWidth="1.5" />
                                <line x1="16" y1="13" x2="8" y2="13" stroke="white" strokeWidth="1.5" />
                                <line x1="16" y1="17" x2="8" y2="17" stroke="white" strokeWidth="1.5" />
                                <polyline points="10 9 9 9 8 9" stroke="white" strokeWidth="1.5" />
                            </svg>
                        </div>
                        <div className={styles.cardContent}>
                            <h3 className={styles.cardTitle}>{test.title}</h3>
                            <div className={styles.cardMeta}>
                                <span className={styles.metaItem}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M4 4h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 10h4v4H4zm6 0h4v4h-4zm6 0h4v4h-4zM4 16h4v4H4zm6 0h4v4h-4z" />
                                    </svg>
                                    {test.questions} savol
                                </span>
                                <span className={styles.metaItem}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                                    </svg>
                                    {test.time}
                                </span>
                                <span className={styles.metaItem}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M5 9.2h3V19H5zM10.6 5h2.8v14h-2.8zm5.6 8H19v6h-2.8z" />
                                    </svg>
                                    {test.level}
                                </span>
                            </div>
                        </div>
                        <Link href={`/quiz/${test.id}`} className={styles.startBtn}>
                            Boshlash
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
