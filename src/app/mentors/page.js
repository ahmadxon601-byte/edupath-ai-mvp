"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./mentors.module.css";

const CATEGORIES = ["Barchasi", "Frontend", "Backend", "UI/UX", "Data Science", "Mobile"];

const MENTORS = [
    {
        id: 1,
        name: "Azamat Oxundi",
        role: "Backend mentor",
        category: "Backend",
        color: "#3B82F6",
    },
    {
        id: 2,
        name: "Malika Rasulova",
        role: "UI/UX Designer mentor",
        category: "UI/UX",
        color: "#EC4899",
    },
    {
        id: 3,
        name: "Sardor Ikromov",
        role: "Frontend mentor",
        category: "Frontend",
        color: "#10B981",
    },
    {
        id: 4,
        name: "Kamola Mirzaeva",
        role: "Product Management mentor",
        category: "Barchasi",
        color: "#F59E0B",
    },
    {
        id: 5,
        name: "Jasur Aliev",
        role: "Mobile Developer mentor",
        category: "Mobile",
        color: "#06B6D4",
    },
    {
        id: 6,
        name: "Dilshod Karimov",
        role: "Data Science mentor",
        category: "Data Science",
        color: "#8B5CF6",
    },
];

export default function MentorsPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState("Barchasi");

    const filteredMentors = MENTORS.filter((mentor) => {
        const matchesSearch = mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            mentor.role.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === "Barchasi" || mentor.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className={styles.page}>
            {/* Search */}
            <div className={styles.searchBox}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                    type="text"
                    placeholder="Mentor yoki yo'nalish qidiring..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={styles.searchInput}
                />
            </div>

            {/* Categories */}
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

            {/* AI Recommendation Banner */}
            <div className={styles.aiBanner}>
                <div className={styles.aiIcon}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                    </svg>
                </div>
                <span className={styles.aiText}>Qaysi mentor sizga mos? AI tavsiya bering.</span>
                <button className={styles.aiBtn}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M7 2v11h3v9l7-12h-4l4-8z" />
                    </svg>
                    AI tavsiya
                </button>
            </div>

            {/* Mentors Grid */}
            <div className={styles.grid}>
                {filteredMentors.map((mentor) => (
                    <div key={mentor.id} className={styles.card}>
                        <div className={styles.avatar} style={{ background: `linear-gradient(135deg, ${mentor.color}, ${mentor.color}99)` }}>
                            <span className={styles.avatarInitials}>
                                {mentor.name.split(" ").map(n => n[0]).join("")}
                            </span>
                        </div>
                        <h3 className={styles.name}>{mentor.name}</h3>
                        <p className={styles.role}>{mentor.role}</p>
                        <Link href={`/mentors/${mentor.id}`} className={styles.viewBtn}>
                            Kurslarni ko'rish
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
