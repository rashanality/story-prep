"use client";

import { useEffect, useState } from "react";
import { Role } from "./RoleSelector";
import styles from "./PromptGenerator.module.css";

interface PromptGeneratorProps {
    role: Role | null;
}

const PROMPTS: Record<string, string[]> = {
    abstract: [
        "Ask 'What do you think will happen next?' before turning the page.",
        "Connect the story to real life: 'Remember when we saw a dog like that?'",
        "Ask 'Why do you think the character did that?'",
    ],
    performer: [
        "Use a squeaky voice for the small characters and a deep voice for the big ones.",
        "Make sound effects! 'Woosh', 'Bang', 'Pop'!",
        "Use your hands to show how big or small things are in the story.",
    ],
    describer: [
        "Point to the background details: 'Look at that tiny bird in the tree!'",
        "Count the objects on the page together.",
        "Name the colors of the characters' clothes.",
    ],
    emotion: [
        "Ask 'How does the bear look right now? Happy or sad?'",
        "Mimic the character's facial expression and ask your child to do the same.",
        "Talk about a time you felt the same way as the character.",
    ],
};

export default function PromptGenerator({ role }: PromptGeneratorProps) {
    const [prompt, setPrompt] = useState<string>("");

    useEffect(() => {
        if (role) {
            const rolePrompts = PROMPTS[role.id];
            const randomPrompt = rolePrompts[Math.floor(Math.random() * rolePrompts.length)];
            setPrompt(randomPrompt);
        }
    }, [role]);

    if (!role) return null;

    return (
        <div className={styles.container} style={{ "--role-color": role.color } as React.CSSProperties}>
            <div className={styles.label}>Your Mission</div>
            <div className={styles.prompt}>"{prompt}"</div>
            <div className={styles.tip}>Try this just once during the story!</div>
        </div>
    );
}
