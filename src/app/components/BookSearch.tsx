"use client";

import { useState } from "react";
import styles from "./BookSearch.module.css";

interface Book {
    key: string;
    title: string;
    author_name?: string[];
    cover_i?: number;
    first_publish_year?: number;
}

interface BookSearchProps {
    onAddBook: (book: Book) => void;
}

export default function BookSearch({ onAddBook }: BookSearchProps) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<Book[]>([]);
    const [loading, setLoading] = useState(false);

    const searchBooks = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        try {
            const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=5`);
            const data = await res.json();
            setResults(data.docs || []);
        } catch (error) {
            console.error("Failed to fetch books", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <h2 className={styles.heading}>Add to Your Library</h2>
            <form onSubmit={searchBooks} className={styles.form}>
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by title or author..."
                    className={styles.input}
                />
                <button type="submit" className={styles.button} disabled={loading}>
                    {loading ? "..." : "Search"}
                </button>
            </form>

            <div className={styles.results}>
                {results.map((book) => (
                    <div key={book.key} className={styles.resultItem}>
                        <div className={styles.bookInfo}>
                            <div className={styles.bookTitle}>{book.title}</div>
                            <div className={styles.bookAuthor}>
                                {book.author_name?.join(", ") || "Unknown Author"} ({book.first_publish_year})
                            </div>
                        </div>
                        <button onClick={() => onAddBook(book)} className={styles.addButton}>
                            +
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
