"use client";

import { useState, useEffect } from "react";
import styles from "./SharedHistory.module.css";

interface Session {
    id: string;
    date: string;
    durationMinutes: number;
    bookTitle?: string;
}

interface SharedHistoryProps {
    sessions: Session[];
    onLogSession: () => void;
}

export default function SharedHistory({ sessions, onLogSession }: SharedHistoryProps) {
    const [totalHours, setTotalHours] = useState(0);

    useEffect(() => {
        const totalMinutes = sessions.reduce((acc, session) => acc + session.durationMinutes, 0);
        setTotalHours(Math.round((totalMinutes / 60) * 10) / 10);
    }, [sessions]);

    return (
        <div className={styles.container}>
            <div className={styles.clockContainer}>
                <div className={styles.clockLabel}>Total Shared Hours</div>
                <div className={styles.clockValue}>{totalHours}</div>
                <div className={styles.clockSub}>Hours of Bonding</div>
            </div>

            <button className={styles.logButton} onClick={onLogSession}>
                <span className={styles.logIcon}>📖</span>
                <span className={styles.logText}>We Read Today</span>
                <span className={styles.logSub}>+5 Minutes</span>
            </button>

            <div className={styles.timeline}>
                <h3 className={styles.timelineHeading}>Recent Memories</h3>
                {sessions.length === 0 ? (
                    <p className={styles.emptyTimeline}>No sessions yet. Start reading!</p>
                ) : (
                    <div className={styles.timelineList}>
                        {sessions.slice(0, 5).map((session) => (
                            <div key={session.id} className={styles.timelineItem}>
                                <div className={styles.timelineDate}>
                                    {new Date(session.date).toLocaleDateString(undefined, {
                                        month: "short",
                                        day: "numeric",
                                    })}
                                </div>
                                <div className={styles.timelineContent}>
                                    <div className={styles.timelineTitle}>
                                        {session.bookTitle || "Story Time"}
                                    </div>
                                    <div className={styles.timelineDuration}>
                                        {session.durationMinutes} mins
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
