"use client";

import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import TopNavbar from "./TopNavbar";
import styles from "./AppShell.module.css";

const AUTH_PATHS = ["/login", "/register", "/forgot-password"];
const FULL_BLEED_PATHS = ["/ai-chat"]; // Pages without main padding

export default function AppShell({ children }) {
  const pathname = usePathname();
  const isAuthPage = AUTH_PATHS.some((path) => pathname?.startsWith(path));
  const isFullBleed = FULL_BLEED_PATHS.some((path) => pathname?.startsWith(path));

  if (isAuthPage) {
    return <>{children}</>;
  }

  return (
    <div className={styles.layout}>
      <Sidebar />
      <div className={styles.contentArea}>
        <TopNavbar />
        <main className={`${styles.main} ${isFullBleed ? styles.fullBleed : ""}`}>
          {children}
        </main>
      </div>
    </div>
  );
}
