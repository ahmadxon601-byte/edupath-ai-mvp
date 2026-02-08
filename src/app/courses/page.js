"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./courses.module.css";

const CATEGORIES = ["Barchasi", "Dasturlash", "Dizayn", "Marketing"];

const COURSES = [
    {
        id: 1,
        title: "Kiberxavfsizlik asoslari: 2024...",
        image: "/images/cyber.jpg",
        videos: 24,
        duration: "12 soat",
        instructor: "Anvar Karimov",
        instructorAvatar: null,
        category: "Dasturlash",
    },
    {
        id: 2,
        title: "UI/UX Dizayn: Figma masterklass",
        image: "/images/uiux.jpg",
        videos: 36,
        duration: "18 soat",
        instructor: "Malika Saidova",
        instructorAvatar: null,
        category: "Dizayn",
    },
    {
        id: 3,
        title: "AI va Machine Learning: To'liq kurs",
        image: "/images/ai.jpg",
        videos: 48,
        duration: "24 soat",
        instructor: "EduPath AI",
        instructorAvatar: null,
        category: "Dasturlash",
    },
    {
        id: 4,
        title: "Raqamli Marketing: Strategiya va SEO",
        image: "/images/marketing.jpg",
        videos: 15,
        duration: "8 soat",
        instructor: "Jasur Ismoilov",
        instructorAvatar: null,
        category: "Marketing",
    },
    {
        id: 5,
        title: "Modern JavaScript: ES6+ dan React...",
        image: "/images/js.jpg",
        videos: 42,
        duration: "20 soat",
        instructor: "Sardor Alimov",
        instructorAvatar: null,
        category: "Dasturlash",
    },
    {
        id: 6,
        title: "Ingliz tili: IELTS 7.5+ Strategiyalari",
        image: "/images/ielts.jpg",
        videos: 30,
        duration: "15 soat",
        instructor: "Dilnoza Rahimova",
        instructorAvatar: null,
        category: "Barchasi",
    },
];

const CURRENT_COURSE = {
    title: "Python Asoslari: Ma'lumotlar tuzilmasi",
    module: "Modul 4: Lug'atlar va To'plamlar",
    progress: 75,
};

export default function CoursesPage() {
    const [activeCategory, setActiveCategory] = useState("Barchasi");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredCourses = COURSES.filter((course) => {
        const matchesCategory = activeCategory === "Barchasi" || course.category === activeCategory;
        const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className={styles.page}>
            {/* Current Course Banner */}
            <div className={styles.currentCourse}>
                <div className={styles.currentImage}>
                    <div className={styles.currentImagePlaceholder}>
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                        </svg>
                    </div>
                </div>
                <div className={styles.currentContent}>
                    <span className={styles.currentTag}>HOZIRGI KURS</span>
                    <h2 className={styles.currentTitle}>{CURRENT_COURSE.title}</h2>
                    <p className={styles.currentModule}>{CURRENT_COURSE.module}</p>
                    <div className={styles.currentProgress}>
                        <span>Kursning {CURRENT_COURSE.progress}% bajarildi</span>
                        <div className={styles.progressBar}>
                            <div className={styles.progressFill} style={{ width: `${CURRENT_COURSE.progress}%` }} />
                        </div>
                    </div>
                </div>
                <Link href="/lesson/L001" className={styles.continueBtn}>
                    Davom etish
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                    </svg>
                </Link>
            </div>

            {/* Search and Filters */}
            <div className={styles.filters}>
                <div className={styles.searchBox}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Kurslarni qidiring..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
                <div className={styles.categories}>
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            className={`${styles.categoryBtn} ${activeCategory === cat ? styles.active : ""}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Course Grid */}
            <div className={styles.grid}>
                {filteredCourses.map((course) => (
                    <div key={course.id} className={styles.card}>
                        <div className={styles.cardImage}>
                            <div className={styles.cardImagePlaceholder}>
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" opacity="0.5">
                                    <path d="M21 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H3V5h18v14zM8 15l2.5-3.21 1.79 2.15 2.5-3.22L19 15H5l3-4.01z" />
                                </svg>
                            </div>
                        </div>
                        <div className={styles.cardContent}>
                            <h3 className={styles.cardTitle}>{course.title}</h3>
                            <div className={styles.cardMeta}>
                                <span className={styles.cardMetaItem}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                    {course.videos} video
                                </span>
                                <span className={styles.cardMetaItem}>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                                    </svg>
                                    {course.duration}
                                </span>
                            </div>
                            <div className={styles.cardInstructor}>
                                <div className={styles.instructorAvatar}>
                                    {course.instructor.slice(0, 1)}
                                </div>
                                <span>Ustoz: <strong>{course.instructor}</strong></span>
                            </div>
                            <Link href={`/courses/${course.id}`} className={styles.cardBtn}>
                                Kursda o'qish
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
