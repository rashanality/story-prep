"use client";

import { useState, useEffect } from "react";
import RoleSelector, { Role } from "./components/RoleSelector";
import PromptGenerator from "./components/PromptGenerator";
import BookSearch from "./components/BookSearch";
import Library, { Book } from "./components/Library";
import Suggestions from "./components/Suggestions";
import SharedHistory from "./components/SharedHistory";
import Research from "./components/Research";
import styles from "./page.module.css";

interface Session {
  id: string;
  date: string;
  durationMinutes: number;
  bookTitle?: string;
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<"prep" | "hub" | "history" | "research">("prep");
  const [role, setRole] = useState<Role | null>(null);
  const [library, setLibrary] = useState<Book[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [mounted, setMounted] = useState(false);

  // Load data from localStorage on mount
  useEffect(() => {
    setMounted(true);
    const savedRole = localStorage.getItem("storyPrep_role");
    const savedLibrary = localStorage.getItem("storyPrep_library");
    const savedSessions = localStorage.getItem("storyPrep_sessions");

    if (savedRole) setRole(JSON.parse(savedRole));
    if (savedLibrary) setLibrary(JSON.parse(savedLibrary));
    if (savedSessions) setSessions(JSON.parse(savedSessions));
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (!mounted) return;
    if (role) localStorage.setItem("storyPrep_role", JSON.stringify(role));
    localStorage.setItem("storyPrep_library", JSON.stringify(library));
    localStorage.setItem("storyPrep_sessions", JSON.stringify(sessions));
  }, [role, library, sessions, mounted]);

  const handleAddBook = (book: Book) => {
    if (!library.find((b) => b.key === book.key)) {
      setLibrary([book, ...library]);
    }
  };

  const handleRemoveBook = (key: string) => {
    setLibrary(library.filter((b) => b.key !== key));
  };

  const handleLogSession = () => {
    const newSession: Session = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      durationMinutes: 5,
      bookTitle: library.length > 0 ? library[0].title : "Story Time",
    };
    setSessions([newSession, ...sessions]);
  };

  if (!mounted) return null;

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.logo}>
          <span className={styles.logoIcon}>🐻</span> Dad's Story Prep
        </h1>
        <nav className={styles.nav}>
          <button
            className={`${styles.navItem} ${activeTab === "prep" ? styles.active : ""}`}
            onClick={() => setActiveTab("prep")}
          >
            Prep
          </button>
          <button
            className={`${styles.navItem} ${activeTab === "hub" ? styles.active : ""}`}
            onClick={() => setActiveTab("hub")}
          >
            Hub
          </button>
          <button
            className={`${styles.navItem} ${activeTab === "history" ? styles.active : ""}`}
            onClick={() => setActiveTab("history")}
          >
            History
          </button>
          <button
            className={`${styles.navItem} ${activeTab === "research" ? styles.active : ""}`}
            onClick={() => setActiveTab("research")}
          >
            Why?
          </button>
        </nav>
      </header>

      <div className={styles.content}>
        {activeTab === "prep" && (
          <div className="animate-fade-in">
            <RoleSelector onSelect={setRole} />
            <PromptGenerator role={role} />
          </div>
        )}

        {activeTab === "hub" && (
          <div className="animate-fade-in">
            <Suggestions role={role} />
            <BookSearch onAddBook={handleAddBook} />
            <Library books={library} onRemoveBook={handleRemoveBook} />
          </div>
        )}

        {activeTab === "history" && (
          <div className="animate-fade-in">
            <SharedHistory sessions={sessions} onLogSession={handleLogSession} />
          </div>
        )}

        {activeTab === "research" && (
          <div className="animate-fade-in">
            <Research />
          </div>
        )}
      </div>
    </main>
  );
}
