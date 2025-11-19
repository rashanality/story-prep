"use client";

import styles from "./Research.module.css";

const RESEARCH_ITEMS = [
    {
        id: "harvard",
        title: "The 'Dad Effect' is Real",
        source: "Harvard University",
        summary: "A 2015 Harvard study found that fathers spark more imaginative discussions than mothers. While mothers often focus on details ('What color is the apple?'), fathers ask abstract questions ('What would you do if you found a giant apple?'). This 'imaginative bridge' builds critical thinking and language skills.",
        link: "https://www.gse.harvard.edu/ideas/news/15/11/benefits-dad-reading",
    },
    {
        id: "psychology",
        title: "Supercharging Vocabulary",
        source: "Psychology Today",
        summary: "Fathers tend to use more complex vocabulary and longer sentences when reading. This exposure to 'non-immediate' language—words that go beyond the here and now—is a key predictor of a child's future reading success and academic achievement.",
        link: "https://www.psychologytoday.com/us/blog/the-moment-youth/201906/the-importance-fathers-reading-their-children",
    },
    {
        id: "emotional",
        title: "Building Emotional Security",
        source: "The Fathering Project",
        summary: "Reading together isn't just about smarts; it's about hearts. Regular reading sessions with dad have been linked to better behavioral outcomes, reduced anxiety, and a stronger, more secure father-child attachment.",
        link: "https://thefatheringproject.org/fathering-channel/reading-to-kids/",
    },
];

export default function Research() {
    return (
        <div className={styles.container}>
            <h2 className={styles.heading}>Why It Matters</h2>
            <p className={styles.intro}>
                You are doing something amazing. Science shows that your unique reading style gives your child a developmental advantage that no one else can provide.
            </p>
            <div className={styles.grid}>
                {RESEARCH_ITEMS.map((item) => (
                    <div key={item.id} className={styles.card}>
                        <div className={styles.source}>{item.source}</div>
                        <h3 className={styles.title}>{item.title}</h3>
                        <p className={styles.summary}>{item.summary}</p>
                        <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.link}
                        >
                            Read the Study →
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
}
