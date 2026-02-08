"use client";

import { useState, useEffect } from "react";
import { useAuth } from "./AuthProvider";
import { useTheme } from "./ThemeProvider";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./TopNavbar.module.css";

export default function TopNavbar() {
    const { user, signOut } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const pathname = usePathname();
    const [isNotifOpen, setIsNotifOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    // Close dropdowns on outside click
    useEffect(() => {
        const handleClick = (e) => {
            if (
                !e.target.closest(`.${styles.dropdown}`) &&
                !e.target.closest(`.${styles.navBtn}`) &&
                !e.target.closest(`.${styles.profileBtn}`)
            ) {
                setIsNotifOpen(false);
                setIsProfileOpen(false);
            }
        };
        document.addEventListener("click", handleClick);
        return () => document.removeEventListener("click", handleClick);
    }, []);

    // Close on ESC
    useEffect(() => {
        const handleKey = (e) => {
            if (e.key === "Escape") {
                setIsNotifOpen(false);
                setIsProfileOpen(false);
            }
        };
        window.addEventListener("keydown", handleKey);
        return () => window.removeEventListener("keydown", handleKey);
    }, []);

    const displayName = user?.displayName || user?.email?.split("@")[0] || "Foydalanuvchi";
    const initials = displayName.slice(0, 2).toUpperCase();
    const avatarUrl = user?.avatarUrl || user?.photoURL;

    // Dynamic Title Logic
    let pageTitle = "";
    if (pathname === "/dashboard" || pathname === "/") {
        pageTitle = `Xush kelibsiz, ${displayName}`;
    } else if (pathname === "/courses") {
        pageTitle = "Kurslar";
    } else if (pathname.startsWith("/quiz") || pathname.startsWith("/tests")) {
        pageTitle = "Testlar";
    } else if (pathname === "/ai-chat") {
        pageTitle = "AI Yordamchi";
    } else if (pathname === "/profile") {
        pageTitle = "Profil";
    } else if (pathname === "/settings") {
        pageTitle = "Sozlamalar";
    } else if (pathname === "/mentors") {
        pageTitle = "Mentorlar";
    } else if (pathname === "/analytics") {
        pageTitle = "Statistika";
    } else if (pathname === "/results") {
        pageTitle = "Natijalar";
    } else if (pathname.startsWith("/lesson")) {
        pageTitle = "Dars";
    }

    const handleSignOut = async () => {
        try {
            if (signOut) await signOut();
        } catch (e) {
            console.error("Sign out error:", e);
        }
    };

    return (
        <nav className={styles.navbar}>
            <div className={styles.left}>
                {pageTitle && <h1 className={styles.pageTitle}>{pageTitle}</h1>}
            </div>

            <div className={styles.right}>
                {/* Notifications */}
                <div className={styles.dropdownWrap}>
                    <button
                        className={styles.navBtn}
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsNotifOpen(!isNotifOpen);
                            setIsProfileOpen(false);
                        }}
                        aria-label="Bildirishnomalar"
                    >
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                        </svg>
                    </button>
                    {isNotifOpen && (
                        <div className={styles.dropdown}>
                            <div className={styles.dropdownHeader}>
                                <span>Bildirishnomalar</span>
                                <button className={styles.markRead}>Barchasini o'qilgan</button>
                            </div>
                            <div className={styles.notifList}>
                                <div className={styles.notifItem}>
                                    <span className={styles.notifDot} />
                                    <div>
                                        <p>Yangi kurs mavjud</p>
                                        <span>5 daqiqa oldin</span>
                                    </div>
                                </div>
                                <div className={styles.notifItem}>
                                    <span className={styles.notifDot} />
                                    <div>
                                        <p>Test natijalaringiz tayyor</p>
                                        <span>1 soat oldin</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Theme toggle */}
                <button
                    className={styles.navBtn}
                    onClick={toggleTheme}
                    aria-label={theme === "dark" ? "Light mode" : "Dark mode"}
                >
                    {theme === "dark" ? (
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="5" />
                            <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                        </svg>
                    ) : (
                        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        </svg>
                    )}
                </button>

                {/* Profile */}
                <div className={styles.dropdownWrap}>
                    <button
                        className={styles.profileBtn}
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsProfileOpen(!isProfileOpen);
                            setIsNotifOpen(false);
                        }}
                    >
                        <div className={styles.userInfo}>
                            <span className={styles.userName}>{displayName}</span>
                            <span className={styles.userRole}>STUDENT</span>
                        </div>
                        <div className={styles.avatar}>
                            {avatarUrl ? (
                                <img src={avatarUrl} alt={displayName} />
                            ) : (
                                initials
                            )}
                        </div>
                    </button>
                    {isProfileOpen && (
                        <div className={styles.dropdown}>
                            <Link href="/profile" className={styles.dropdownItem}>
                                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                                Profil
                            </Link>
                            <Link href="/settings" className={styles.dropdownItem}>
                                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <circle cx="12" cy="12" r="3" />
                                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                                </svg>
                                Sozlamalar
                            </Link>
                            <button className={styles.dropdownItem} onClick={handleSignOut}>
                                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                    <polyline points="16 17 21 12 16 7" />
                                    <line x1="21" y1="12" x2="9" y2="12" />
                                </svg>
                                Chiqish
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
}
