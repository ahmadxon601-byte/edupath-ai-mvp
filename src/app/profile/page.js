"use client";

import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/components/AuthProvider";
import { updateProfile } from "@/lib/auth";
import { useRouter } from "next/navigation";
import styles from "./profile.module.css";

export default function ProfilePage() {
    const { user, refresh, signOut } = useAuth();
    const router = useRouter();

    const [displayName, setDisplayName] = useState("");
    const [avatarUrl, setAvatarUrl] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState(null);

    const fileInputRef = useRef(null);

    useEffect(() => {
        if (user) {
            setDisplayName(user.displayName || user.email?.split("@")[0] || "");
            setAvatarUrl(user.avatarUrl || "");
        }
    }, [user]);

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.size > 2 * 1024 * 1024) { // 2MB limit
            setMessage({ type: "error", text: "Rasm hajmi 2MB dan oshmasligi kerak" });
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            setAvatarUrl(reader.result);
        };
        reader.readAsDataURL(file);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setIsSaving(true);
        setMessage(null);

        try {
            await updateProfile({ displayName, avatarUrl });
            await refresh(); // Refresh global auth state
            setMessage({ type: "success", text: "Profil muvaffaqiyatli yangilandi!" });
            setTimeout(() => router.push("/dashboard"), 1000); // Redirect after 1s
        } catch (error) {
            console.error("Save error:", error);
            setMessage({ type: "error", text: "Xatolik yuz berdi. Qaytadan urinib ko'ring." });
        } finally {
            setIsSaving(false);
        }
    };

    const handleLogout = async () => {
        if (confirm("Haqiqatan ham tizimdan chiqmoqchimisiz?")) {
            await signOut();
            router.push("/login");
        }
    };

    if (!user) return null; // Or loading spinner

    const initials = displayName ? displayName.slice(0, 2).toUpperCase() : user.email?.slice(0, 2).toUpperCase();

    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <h1 className={styles.title}>Mening profilim</h1>
                <p className={styles.subtitle}>Shaxsiy ma'lumotlaringizni boshqaring</p>
            </div>

            <div className={styles.card}>
                {/* AVATAR SECTION */}
                <div className={styles.avatarSection}>
                    <div className={styles.avatarContainer}>
                        <div
                            className={styles.avatarWrapper}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            {avatarUrl ? (
                                <img src={avatarUrl} alt="Avatar" />
                            ) : (
                                <div className={styles.avatarPlaceholder}>
                                    {initials}
                                </div>
                            )}
                            <div className={styles.editOverlay}>
                                <svg className={styles.cameraIcon} width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                                    <circle cx="12" cy="13" r="4" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className={styles.uploadHint}>
                        <button
                            className={styles.uploadBtn}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            Rasm yuklash
                        </button>
                        <span className={styles.fileInfo}>JPG yoki PNG (max. 2MB)</span>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            hidden
                            onChange={handleFileChange}
                        />
                    </div>
                </div>

                {/* FORM */}
                <form className={styles.form} onSubmit={handleSave}>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>To'liq ism</label>
                        <div className={styles.inputWrapper}>
                            <svg className={styles.inputIcon} width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                            </svg>
                            <input
                                type="text"
                                className={styles.input}
                                value={displayName}
                                onChange={(e) => setDisplayName(e.target.value)}
                                placeholder="Ismingizni kiriting"
                            />
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label className={styles.label}>Email</label>
                        <div className={styles.inputWrapper}>
                            <svg className={styles.inputIcon} width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                <polyline points="22,6 12,13 2,6" />
                            </svg>
                            <input
                                type="email"
                                className={styles.input}
                                value={user.email}
                                disabled
                            />
                        </div>
                    </div>

                    {message && (
                        <div className={`${styles.message} ${message.type === "success" ? styles.success : styles.error}`}>
                            {message.text}
                        </div>
                    )}

                    <div className={styles.actions}>
                        <button
                            type="button"
                            className={styles.logoutBtn}
                            onClick={handleLogout}
                        >
                            <svg className={styles.logoutIcon} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                                <polyline points="16 17 21 12 16 7" />
                                <line x1="21" y1="12" x2="9" y2="12" />
                            </svg>
                            Chiqish
                        </button>
                        <button
                            type="submit"
                            className={styles.saveBtn}
                            disabled={isSaving}
                        >
                            {isSaving ? "Saqlanmoqda..." : (
                                <>
                                    <span>Saqlash</span>
                                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
