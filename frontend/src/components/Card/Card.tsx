import type { Book } from "../../type/bookType";

interface BookCardProps {
    book: Book;
    children?: React.ReactNode;
    hideStock?: boolean;
    badge?: string;
    onOpen?: () => void;
}

export function BookCard({
    book,
    children,
    hideStock = false,
    badge,
    onOpen,
}: BookCardProps) {
    const stockClass =
        book.stock === 0
            ? "out-of-stock"
            : book.stock <= 5
              ? "low-stock"
              : "in-stock";

    const stockText =
        book.stock === 0
            ? "Out of stock"
            : book.stock <= 5
              ? `Only ${book.stock} left`
              : `${book.stock} in stock`;

    return (
        <div className="col-12 col-sm-6 col-lg-4 mb-4">
            <div className="card book-card h-100">
                <div
                    className={`book-card-media ${onOpen ? "book-card-clickable" : ""}`}
                    onClick={onOpen}
                >
                    {book.image_url ? (
                        <img
                            src={book.image_url}
                            alt={book.title}
                            className="book-card-img"
                        />
                    ) : (
                        <div className="book-card-placeholder">No Cover</div>
                    )}
                </div>

                <div className="card-body d-flex flex-column p-3 p-md-4">
                    <div className="d-flex justify-content-between align-items-center gap-2 mb-2">
                        <span className="book-category-badge">{book.category}</span>
                        {badge ? (
                            <span className="book-status-badge">{badge}</span>
                        ) : (
                            !hideStock && (
                                <span className={`book-stock-badge ${stockClass}`}>
                                    {stockText}
                                </span>
                            )
                        )}
                    </div>

                    <h5
                        className={`book-card-title ${onOpen ? "book-card-clickable" : ""}`}
                        title={book.title}
                        onClick={onOpen}
                    >
                        {book.title}
                    </h5>
                    <p className="book-card-author">by {book.author}</p>

                    <div className="d-flex align-items-baseline justify-content-between mb-3 pt-2 border-top border-light-subtle">
                        <span className="book-card-price">
                            ₹{Number(book.price).toLocaleString("en-IN")}
                        </span>
                    </div>

                    <div className="mt-auto d-flex flex-column gap-2">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
