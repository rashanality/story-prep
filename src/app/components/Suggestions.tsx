"use client";

import { Role } from "./RoleSelector";
import styles from "./Suggestions.module.css";

interface SuggestionsProps {
    role: Role | null;
}

const SUGGESTIONS: Record<string, { title: string; reason: string }[]> = {
    abstract: [
        { title: "The Day the Crayons Quit", reason: "Great for asking 'What if?' questions." },
        { title: "Harold and the Purple Crayon", reason: "Perfect for imagination and problem solving." },
    ],
    performer: [
        { title: "We're Going on a Bear Hunt", reason: "Full of sound effects and actions!" },
        { title: "Don't Let the Pigeon Drive the Bus!", reason: "Requires big voices and dramatic 'NO's!" },
    ],
    describer: [
        { title: "Richard Scarry's Cars and Trucks", reason: "Thousands of details to spot and name." },
        { title: "Where's Waldo?", reason: "The ultimate detail detective challenge." },
    ],
    emotion: [
        { title: "The Color Monster", reason: "Directly addresses feelings and colors." },
        { title: "Llama Llama Red Pajama", reason: "Good for talking about separation anxiety." },
    ],
};

export default function Suggestions({ role }: SuggestionsProps) {
    if (!role) return null;

    const suggestions = SUGGESTIONS[role.id] || [];

    return (
        <div className={styles.container}>
            <h3 className={styles.heading}>Perfect for {role.title}s</h3>
            <div className={styles.list}>
                {suggestions.map((book, index) => (
                    <div key={index} className={styles.item}>
                        <div className={styles.bookTitle}>{book.title}</div>
                        <div className={styles.reason}>{book.reason}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
