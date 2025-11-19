"use client";

import styles from "./Library.module.css";

export interface Book {
    key: string;
    title: string;
    author_name?: string[];
    cover_i?: number;
    first_publish_year?: number;
}

interface LibraryProps {
    books: Book[];
    onRemoveBook: (key: string) => void;
}

export default function Library({ books, onRemoveBook }: LibraryProps) {
    if (books.length === 0) {
        return (
            <div className={styles.emptyState}>
                <p>Your library is empty. Search for a book to get started!</p>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <h2 className={styles.heading}>My Library</h2>
            <div className={styles.grid}>
                {books.map((book) => (
                    <div key={book.key} className={styles.card}>
                        <div className={styles.cover}>
                            {book.cover_i ? (
                                <img
                                    src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                                    alt={book.title}
                                    className={styles.coverImage}
                                />
                            ) : (
                                <div className={styles.placeholderCover}>{book.title[0]}</div>
                            )}
                        </div>
                        <div className={styles.info}>
                            <h3 className={styles.title}>{book.title}</h3>
                            <p className={styles.author}>{book.author_name?.[0] || "Unknown"}</p>
                        </div>
                        <button
                            className={styles.removeButton}
                            onClick={() => onRemoveBook(book.key)}
                            aria-label="Remove book"
                        >
                            ×
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
