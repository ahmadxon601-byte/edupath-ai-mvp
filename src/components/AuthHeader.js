"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "./AuthProvider";

export default function AuthHeader() {
  const { user, loading, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handler = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  const emailLabel = user?.email || "Foydalanuvchi";

  return (
    <nav className="nav" style={{ alignItems: "center", gap: "18px" }}>
      <Link href="/">Home</Link>
      <Link href="/dashboard">Dashboard</Link>
      {!loading && !user && <Link href="/login">Kirish</Link>}
      {!loading && user && (
        <div
          ref={menuRef}
          style={{ position: "relative", display: "flex", alignItems: "center" }}
        >
          <button
            onClick={() => setOpen((v) => !v)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 34,
              height: 34,
              padding: 0,
              borderRadius: "50%",
              border: "1px solid var(--border)",
              background: "#f1f1f1",
              cursor: "pointer",
              boxShadow: "0 8px 18px rgba(15,107,102,0.12)",
            }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="12" cy="7.5" r="4" fill="#b0b0b0" />
              <path
                d="M4 19.5C4.6 15.5 7.9 14 12 14C16.1 14 19.4 15.5 20 19.5"
                stroke="#b0b0b0"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
          {open && (
            <div
              style={{
                position: "absolute",
                top: "110%",
                right: 0,
                minWidth: "220px",
                border: "1px solid var(--border)",
                borderRadius: "12px",
                background: "#fffef9",
                boxShadow: "var(--shadow)",
                padding: "12px",
                zIndex: 20,
                marginTop: 6,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    background: "var(--accent)",
                    color: "#fff",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 700,
                  }}
                >
                  {initials}
                </span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13, maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {emailLabel}
                  </div>
                </div>
              </div>
              <button
                onClick={signOut}
                style={{
                  marginTop: "12px",
                  width: "100%",
                  border: "1px solid var(--accent)",
                  borderRadius: "10px",
                  padding: "8px 10px",
                  background: "#fff",
                  color: "var(--accent-strong)",
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "background 0.15s ease, color 0.15s ease",
                }}
              >
                Chiqish
              </button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
