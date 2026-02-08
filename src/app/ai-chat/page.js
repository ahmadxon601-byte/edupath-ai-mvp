"use client";

import { useState, useRef, useEffect } from "react";
import { useAuth } from "@/components/AuthProvider";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import styles from "./ai-chat.module.css";

const STORAGE_KEY = "edupath_ai_conversations";
const QUICK_PROMPTS = [
    "Python asoslari haqida tushuntir",
    "React hooks nima?",
    "SQL so'rovlarni optimallashtirish",
    "Git workflow best practices",
    "REST API dizayn qoidalari",
    "Algoritm murakkabligini hisoblash",
];

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function formatDate(date) {
    const d = new Date(date);
    const now = new Date();
    const diff = now - d;
    if (diff < 60000) return "Hozirgina";
    if (diff < 3600000) return `${Math.floor(diff / 60000)} daqiqa oldin`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)} soat oldin`;
    return d.toLocaleDateString("uz-UZ");
}

export default function AIChatPage() {
    const { user } = useAuth();

    // Conversations state
    const [conversations, setConversations] = useState([]);
    const [activeConvoId, setActiveConvoId] = useState(null);

    // UI state
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isAttachOpen, setIsAttachOpen] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [toast, setToast] = useState(null);

    // Refs
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);
    const searchInputRef = useRef(null);
    const recognitionRef = useRef(null);

    // Load conversations from localStorage
    useEffect(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                setConversations(parsed);
                if (parsed.length > 0) {
                    setActiveConvoId(parsed[0].id);
                }
            }
        } catch (e) {
            console.error("Failed to load conversations:", e);
        }
    }, []);

    // Save conversations to localStorage
    useEffect(() => {
        if (conversations.length > 0) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
        }
    }, [conversations]);

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault();
                setIsSearchOpen(true);
            }
            if (e.key === "Escape") {
                setIsSearchOpen(false);
                setIsAttachOpen(false);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    // Focus search input when modal opens
    useEffect(() => {
        if (isSearchOpen && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [isSearchOpen]);

    // Close dropdowns on outside click
    useEffect(() => {
        const handleClick = (e) => {
            if (!e.target.closest(`.${styles.attachMenu}`) && !e.target.closest(`.${styles.plusBtn}`)) {
                setIsAttachOpen(false);
            }
        };
        document.addEventListener("click", handleClick);
        return () => document.removeEventListener("click", handleClick);
    }, []);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const activeConvo = conversations.find(c => c.id === activeConvoId);
    const messages = activeConvo?.messages || [];

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    // Show toast
    const showToast = (message) => {
        setToast(message);
        setTimeout(() => setToast(null), 3000);
    };

    // Create new conversation
    const createNewChat = () => {
        const newConvo = {
            id: generateId(),
            title: "Yangi chat",
            messages: [],
            updatedAt: new Date().toISOString(),
        };
        setConversations(prev => [newConvo, ...prev]);
        setActiveConvoId(newConvo.id);
        setIsDrawerOpen(false);
        inputRef.current?.focus();
    };

    // Send message
    const handleSend = async (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        // Create conversation if none exists
        let convoId = activeConvoId;
        if (!convoId) {
            const newConvo = {
                id: generateId(),
                title: inputValue.slice(0, 30) + (inputValue.length > 30 ? "..." : ""),
                messages: [],
                updatedAt: new Date().toISOString(),
            };
            setConversations(prev => [newConvo, ...prev]);
            convoId = newConvo.id;
            setActiveConvoId(convoId);
        }

        const userMsg = { id: generateId(), role: "user", content: inputValue };

        // Update conversation
        setConversations(prev => prev.map(c => {
            if (c.id === convoId) {
                const newMessages = [...c.messages, userMsg];
                return {
                    ...c,
                    messages: newMessages,
                    title: c.messages.length === 0 ? inputValue.slice(0, 30) : c.title,
                    updatedAt: new Date().toISOString(),
                };
            }
            return c;
        }));

        setInputValue("");
        setIsTyping(true);

        try {
            const currentMessages = [...(activeConvo?.messages || []), userMsg];
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: currentMessages }),
            });
            if (!response.ok) throw new Error("Network error");
            const data = await response.json();

            const aiMsg = {
                id: generateId(),
                role: "assistant",
                content: data.content || "Kechirasiz, xatolik yuz berdi.",
            };

            setConversations(prev => prev.map(c => {
                if (c.id === convoId) {
                    return {
                        ...c,
                        messages: [...c.messages, aiMsg],
                        updatedAt: new Date().toISOString(),
                    };
                }
                return c;
            }));
        } catch (error) {
            const errorMsg = {
                id: generateId(),
                role: "assistant",
                content: "Kechirasiz, xizmatda xatolik yuz berdi.",
            };
            setConversations(prev => prev.map(c => {
                if (c.id === convoId) {
                    return { ...c, messages: [...c.messages, errorMsg] };
                }
                return c;
            }));
        } finally {
            setIsTyping(false);
        }
    };

    // Voice recording
    const toggleRecording = () => {
        if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
            showToast("Brauzer voice qo'llamaydi");
            return;
        }

        if (isRecording) {
            recognitionRef.current?.stop();
            setIsRecording(false);
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.lang = "uz-UZ";
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setInputValue(prev => prev + " " + transcript);
            setIsRecording(false);
        };

        recognition.onerror = () => {
            showToast("Ovoz yozishda xatolik");
            setIsRecording(false);
        };

        recognition.onend = () => setIsRecording(false);

        recognitionRef.current = recognition;
        recognition.start();
        setIsRecording(true);
    };

    // Search results
    const searchResults = searchQuery.trim() ?
        conversations.flatMap(c =>
            c.messages
                .filter(m => m.content.toLowerCase().includes(searchQuery.toLowerCase()))
                .map(m => ({ ...m, convoId: c.id, convoTitle: c.title }))
        ).slice(0, 10) : [];

    // Insert quick prompt
    const insertPrompt = (prompt) => {
        setInputValue(prompt);
        setIsAttachOpen(false);
        inputRef.current?.focus();
    };

    return (
        <div className={styles.wrapper}>
            {/* Toast */}
            {toast && <div className={styles.toast}>{toast}</div>}

            {/* CONVERSATIONS DRAWER */}
            {isDrawerOpen && (
                <div className={styles.drawer}>
                    <div className={styles.drawerHeader}>
                        <h3>Suhbatlar</h3>
                        <button
                            className={styles.drawerClose}
                            onClick={() => setIsDrawerOpen(false)}
                            aria-label="Yopish"
                        >
                            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <line x1="18" y1="6" x2="6" y2="18" />
                                <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                        </button>
                    </div>
                    <input
                        type="text"
                        className={styles.drawerSearch}
                        placeholder="Qidirish..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <div className={styles.convoList}>
                        {conversations.length === 0 ? (
                            <p className={styles.emptyConvo}>Suhbatlar yo'q</p>
                        ) : (
                            conversations
                                .filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()))
                                .map(c => (
                                    <button
                                        key={c.id}
                                        className={`${styles.convoItem} ${c.id === activeConvoId ? styles.convoActive : ""}`}
                                        onClick={() => {
                                            setActiveConvoId(c.id);
                                            setIsDrawerOpen(false);
                                        }}
                                    >
                                        <span className={styles.convoTitle}>{c.title}</span>
                                        <span className={styles.convoDate}>{formatDate(c.updatedAt)}</span>
                                    </button>
                                ))
                        )}
                    </div>
                </div>
            )}

            {/* SLIM ICON RAIL */}
            <div className={styles.iconRail}>
                <button
                    className={`${styles.railBtn} ${isDrawerOpen ? styles.active : ""}`}
                    type="button"
                    onClick={() => setIsDrawerOpen(!isDrawerOpen)}
                    aria-label="Suhbatlar paneli"
                >
                    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <line x1="9" y1="3" x2="9" y2="21" />
                    </svg>
                </button>
                <button
                    className={styles.railBtn}
                    type="button"
                    onClick={() => setIsSearchOpen(true)}
                    aria-label="Qidirish (Ctrl+K)"
                >
                    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <circle cx="11" cy="11" r="7" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                </button>
                <button
                    className={styles.railBtn}
                    type="button"
                    onClick={createNewChat}
                    aria-label="Yangi chat"
                >
                    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path d="M12 20h9" />
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                    </svg>
                </button>
            </div>

            {/* MAIN CONTENT - NO HEADER */}
            <div className={styles.main}>
                {/* CHAT AREA */}
                <div className={`${styles.chatArea} ${messages.length > 0 ? styles.hasMessages : ""}`}>
                    {messages.length === 0 ? (
                        <div className={styles.emptyState}>
                            <h2 className={styles.greeting}>Salom, qanday yordam bera olaman?</h2>
                        </div>
                    ) : (
                        <div className={styles.messagesFeed}>
                            {messages.map((msg) => (
                                <div key={msg.id} className={`${styles.msgRow} ${msg.role === "user" ? styles.userRow : ""}`}>
                                    {msg.role !== "user" && (
                                        <div className={styles.aiIcon}>
                                            <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                            </svg>
                                        </div>
                                    )}
                                    <div className={`${styles.bubble} ${msg.role === "user" ? styles.userBubble : styles.aiBubble}`}>
                                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className={styles.msgRow}>
                                    <div className={styles.aiIcon}>
                                        <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                        </svg>
                                    </div>
                                    <div className={styles.typingDots}>
                                        <span></span><span></span><span></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>
                    )}
                </div>

                {/* COMPOSER */}
                <div className={styles.composer}>
                    <form onSubmit={handleSend} className={styles.inputForm}>
                        <div className={styles.inputBox}>
                            {/* Plus/Attach button */}
                            <div className={styles.attachWrap}>
                                <button
                                    type="button"
                                    className={styles.plusBtn}
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setIsAttachOpen(!isAttachOpen);
                                    }}
                                    aria-label="Qo'shimcha amallar"
                                >
                                    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <line x1="12" y1="5" x2="12" y2="19" />
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                    </svg>
                                </button>
                                {isAttachOpen && (
                                    <div className={styles.attachMenu}>
                                        <button
                                            className={styles.attachItem}
                                            onClick={() => {
                                                showToast("Tez kunda");
                                                setIsAttachOpen(false);
                                            }}
                                        >
                                            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                                <polyline points="14 2 14 8 20 8" />
                                            </svg>
                                            Fayl yuklash
                                        </button>
                                        <button
                                            className={styles.attachItem}
                                            onClick={() => {
                                                showToast("Tez kunda");
                                                setIsAttachOpen(false);
                                            }}
                                        >
                                            <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                                <circle cx="8.5" cy="8.5" r="1.5" />
                                                <polyline points="21 15 16 10 5 21" />
                                            </svg>
                                            Rasm qo'shish
                                        </button>
                                        <div className={styles.attachDivider} />
                                        <p className={styles.attachLabel}>Shablon savollar</p>
                                        {QUICK_PROMPTS.map((prompt, i) => (
                                            <button
                                                key={i}
                                                className={styles.promptItem}
                                                onClick={() => insertPrompt(prompt)}
                                            >
                                                {prompt}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <input
                                ref={inputRef}
                                type="text"
                                className={styles.input}
                                placeholder="Ai'dan so'rang"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                            />

                            <button
                                type={inputValue.trim() ? "submit" : "button"}
                                className={`${styles.micBtn} ${isRecording ? styles.recording : ""}`}
                                onClick={inputValue.trim() ? undefined : toggleRecording}
                                aria-label={inputValue.trim() ? "Yuborish" : "Ovoz yozish"}
                            >
                                {inputValue.trim() ? (
                                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <line x1="22" y1="2" x2="11" y2="13" />
                                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                                    </svg>
                                ) : (
                                    <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                                        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                                        <line x1="12" y1="19" x2="12" y2="23" />
                                        <line x1="8" y1="23" x2="16" y2="23" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* SEARCH MODAL */}
            {isSearchOpen && (
                <div className={styles.modalOverlay} onClick={() => setIsSearchOpen(false)}>
                    <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                        <div className={styles.modalHeader}>
                            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <circle cx="11" cy="11" r="7" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input
                                ref={searchInputRef}
                                type="text"
                                className={styles.modalInput}
                                placeholder="Xabarlardan qidirish..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <kbd className={styles.kbd}>ESC</kbd>
                        </div>
                        <div className={styles.modalBody}>
                            {searchQuery.trim() === "" ? (
                                <p className={styles.modalHint}>Qidirish uchun yozing...</p>
                            ) : searchResults.length === 0 ? (
                                <p className={styles.modalHint}>Natija topilmadi</p>
                            ) : (
                                searchResults.map((r) => (
                                    <button
                                        key={r.id}
                                        className={styles.searchResult}
                                        onClick={() => {
                                            setActiveConvoId(r.convoId);
                                            setIsSearchOpen(false);
                                            setSearchQuery("");
                                        }}
                                    >
                                        <span className={styles.resultConvo}>{r.convoTitle}</span>
                                        <span className={styles.resultText}>
                                            {r.content.slice(0, 80)}...
                                        </span>
                                    </button>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
