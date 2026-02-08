"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { logout } from "@/lib/auth";
import { useAuth } from "./AuthProvider";
import styles from "./ProfileModal.module.css";

export default function ProfileModal({ isOpen, onClose, initialName, initialAvatar, onSave }) {
    const router = useRouter();
    const { refresh } = useAuth();
    const [name, setName] = useState(initialName || "");
    const [avatarPreview, setAvatarPreview] = useState(initialAvatar || null);
    const [avatarFile, setAvatarFile] = useState(null);
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const fileInputRef = useRef(null);

    if (!isOpen) return null;

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setAvatarFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        onSave({ name, avatar: avatarPreview });
        onClose();
    };

    const handleSignOut = async () => {
        setIsLoggingOut(true);
        try {
            await logout();
            await refresh();
            router.push("/login");
        } catch (err) {
            console.error("Logout failed:", err);
        } finally {
            setIsLoggingOut(false);
        }
    };

    const initials = name ? name.slice(0, 2).toUpperCase() : "?";

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Profilni tahrirlash</h2>
                    <button className={styles.closeBtn} onClick={onClose}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                <div className={styles.content}>
                    {/* Avatar Section */}
                    <div className={styles.avatarSection}>
                        <div
                            className={styles.avatarPreview}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            {avatarPreview ? (
                                <img src={avatarPreview} alt="Avatar" className={styles.avatarImage} />
                            ) : (
                                <span className={styles.avatarInitials}>{initials}</span>
                            )}
                            <div className={styles.avatarOverlay}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                                    <circle cx="12" cy="13" r="4" />
                                </svg>
                            </div>
                        </div>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className={styles.fileInput}
                        />
                        <p className={styles.avatarHint}>Rasm yuklash uchun bosing</p>
                    </div>

                    {/* Name Input */}
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Ism</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ismingizni kiriting"
                            className={styles.input}
                        />
                    </div>
                </div>

                <div className={styles.footer}>
                    <button className={styles.cancelBtn} onClick={onClose}>
                        Bekor qilish
                    </button>
                    <button className={styles.saveBtn} onClick={handleSave}>
                        Saqlash
                    </button>
                </div>

                {/* Sign Out Section */}
                <div className={styles.signOutSection}>
                    <button
                        className={styles.signOutBtn}
                        onClick={handleSignOut}
                        disabled={isLoggingOut}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                        {isLoggingOut ? "Chiqilmoqda..." : "Chiqish"}
                    </button>
                </div>
            </div>
        </div>
    );
}
