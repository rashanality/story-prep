"use client";

import { useState } from "react";
import styles from "./RoleSelector.module.css";

export type Role = {
    id: string;
    title: string;
    description: string;
    icon: string;
    color: string;
};

const ROLES: Role[] = [
    {
        id: "abstract",
        title: "The Abstract Thinker",
        description: "Focus on ideas, 'what if' questions, and connections to the real world.",
        icon: "🧠",
        color: "var(--primary)",
    },
    {
        id: "performer",
        title: "The Energetic Performer",
        description: "Use funny voices, sound effects, and big gestures to bring the story to life.",
        icon: "🎭",
        color: "var(--accent)",
    },
    {
        id: "describer",
        title: "The Detail Detective",
        description: "Point out colors, shapes, and hidden details in the illustrations.",
        icon: "🔍",
        color: "var(--secondary)",
    },
    {
        id: "emotion",
        title: "The Emotion Coach",
        description: "Talk about how the characters feel and why.",
        icon: "❤️",
        color: "var(--success)",
    },
];

interface RoleSelectorProps {
    onSelect: (role: Role) => void;
}

export default function RoleSelector({ onSelect }: RoleSelectorProps) {
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const handleSelect = (role: Role) => {
        setSelectedId(role.id);
        onSelect(role);
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.heading}>Choose Your Role Today</h2>
            <div className={styles.grid}>
                {ROLES.map((role) => (
                    <button
                        key={role.id}
                        className={`${styles.card} ${selectedId === role.id ? styles.selected : ""}`}
                        onClick={() => handleSelect(role)}
                        style={{ "--role-color": role.color } as React.CSSProperties}
                    >
                        <div className={styles.icon}>{role.icon}</div>
                        <div className={styles.content}>
                            <h3 className={styles.title}>{role.title}</h3>
                            <p className={styles.description}>{role.description}</p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}
