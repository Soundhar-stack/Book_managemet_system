import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import { fetchBooks, setPage } from "../redux/slices/bookSlice";
import { fetchCategories } from "../redux/slices/categorySlice";
import { addToCart, fetchCart } from "../redux/slices/cartSlice";
import { fetchAuthor } from "../redux/slices/authorSlice";
import { Button } from "../components/Button/Button";
import { BookCard } from "../components/Card/Card";
import { Navbar } from "../components/Navbar/NavBar";
import { CartBagOverlay } from "../components/CartBagOverlay/CartBagOverlay";
import { BookSkeletonGrid } from "../components/BookSkeleton/BookSkeleton";
import { Toast } from "../components/Toast/Toast";
import { Footer } from "../components/Footer/Footer";
import type { Book } from "../type/bookType";

function Home() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { books, loading, error, page, limit, totalPages, totalBooks } =
        useAppSelector((state) => state.book);
    const { categories } = useAppSelector((state) => state.category);
    const { authors } = useAppSelector((state) => state.author);
    const { items: cartItems } = useAppSelector((state) => state.cart);

    const [selectedCategory, setSelectedCategory] = useState("ALL");
    const [selectedAuthor, setSelectedAuthor] = useState("ALL");
    const [search, setsearch] = useState("");
    const [addedBook, setAddedBook] = useState<Book | null>(null);
    const [addingBookId, setAddingBookId] = useState<number | null>(null);
    const [toast, setToast] = useState<{ message: string; type: "error" | "success" } | null>(null);
    const navTimerRef = useRef<number | null>(null);

    const cartCount = Array.isArray(cartItems)
        ? cartItems.reduce((sum, item) => sum + Number(item.quantity || 0), 0)
        : 0;

    useEffect(() => {
        dispatch(fetchCategories());
        dispatch(fetchAuthor());
        dispatch(fetchCart());
    }, [dispatch]);

    useEffect(() => {
        dispatch(fetchBooks({ page, limit, search }));
    }, [dispatch, page, limit, search]);

    useEffect(() => {
        return () => {
            if (navTimerRef.current !== null) {
                window.clearTimeout(navTimerRef.current);
            }
        };
    }, []);

    const safeBooks = Array.isArray(books) ? books : [];
    const safeCategories = Array.isArray(categories) ? categories : [];
    const safeAuthors = Array.isArray(authors) ? authors : [];

    const filteredBooks = safeBooks.filter(Boolean).filter((book) => {
        const categoryMatch =
            selectedCategory === "ALL" ||
            !selectedCategory ||
            book.category?.toLowerCase() === selectedCategory.toLowerCase();
        const authorMatch =
            selectedAuthor === "ALL" ||
            !selectedAuthor ||
            book.author?.toLowerCase() === selectedAuthor.toLowerCase();
        return categoryMatch && authorMatch;
    });

    const hasActiveFilters =
        search.trim() !== "" || selectedCategory !== "ALL" || selectedAuthor !== "ALL";

    const clearFilters = () => {
        setsearch("");
        setSelectedCategory("ALL");
        setSelectedAuthor("ALL");
        dispatch(setPage(1));
    };

    const goToCartNow = () => {
        if (navTimerRef.current !== null) {
            window.clearTimeout(navTimerRef.current);
            navTimerRef.current = null;
        }
        navigate("/cart");
    };

    const handleAddToCart = async (book: Book) => {
        if (addingBookId !== null) return;
        setAddingBookId(book.book_id);
        const result = await dispatch(addToCart({ bookId: book.book_id, quantity: 1 }));
        setAddingBookId(null);
        if (addToCart.fulfilled.match(result)) {
            setAddedBook(book);
            navTimerRef.current = window.setTimeout(() => {
                navigate("/cart");
            }, 1300);
        } else if (addToCart.rejected.match(result)) {
            setToast({
                message: String(result.payload || "Could not add book to cart"),
                type: "error",
            });
        }
    };

    const handlePrev = () => {
        if (page > 1) dispatch(setPage(page - 1));
    };

    const handleNext = () => {
        if (page < totalPages) dispatch(setPage(page + 1));
    };

    const isNextDisabled = page >= totalPages || loading;
    const isPrevDisabled = page <= 1 || loading;

    return (
        <div className="app-shell">
            <Navbar>
                <Button variant="outline-light" onClick={() => navigate("/login")}>
                    Login
                </Button>
                <Button variant="outline-light" onClick={() => navigate("/orders")}>
                    Orders
                </Button>
                <Button
                    variant="primary"
                    className="cart-nav-btn"
                    onClick={() => navigate("/cart")}
                >
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                        <path d="M3 6h18" />
                        <path d="M16 10a4 4 0 0 1-8 0" />
                    </svg>
                    Cart
                    {cartCount > 0 && (
                        <span key={cartCount} className="cart-count-badge">
                            {cartCount}
                        </span>
                    )}
                </Button>
            </Navbar>

            <main className="app-main container py-4 page-enter">
                <section className="hero-banner mb-4">
                    <div className="hero-eyebrow">
                        Curated Catalog {totalBooks > 0 ? `• ${totalBooks} Books` : ""}
                    </div>
                    <h1 className="hero-title">Discover your next favorite book</h1>
                    <p className="hero-subtitle">
                        Explore handpicked titles across programming, fiction, fantasy, and
                        self-improvement with instant checkout and order tracking.
                    </p>
                </section>

                <div className="filter-toolbar mb-4 d-flex flex-wrap align-items-center gap-3">
                    <div className="search-input-wrap">
                        <svg
                            className="search-icon"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.3-4.3" />
                        </svg>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search by title, author, or category..."
                            value={search}
                            onChange={(e) => {
                                setsearch(e.target.value);
                                dispatch(setPage(1));
                            }}
                        />
                    </div>

                    <div className="d-flex align-items-center gap-2">
                        <label
                            htmlFor="category-filter"
                            className="form-label mb-0 fw-semibold text-secondary small text-nowrap"
                        >
                            Category
                        </label>
                        <select
                            id="category-filter"
                            className="form-select filter-select"
                            value={selectedCategory}
                            onChange={(e) => {
                                setSelectedCategory(e.target.value);
                                dispatch(setPage(1));
                            }}
                        >
                            <option value="ALL">All Categories</option>
                            {safeCategories.map((cat) => (
                                <option key={cat.category_id} value={cat.name}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="d-flex align-items-center gap-2">
                        <label
                            htmlFor="author-filter"
                            className="form-label mb-0 fw-semibold text-secondary small text-nowrap"
                        >
                            Author
                        </label>
                        <select
                            id="author-filter"
                            className="form-select filter-select"
                            value={selectedAuthor}
                            onChange={(e) => {
                                setSelectedAuthor(e.target.value);
                                dispatch(setPage(1));
                            }}
                        >
                            <option value="ALL">All Authors</option>
                            {safeAuthors.map((a) => (
                                <option key={a.author_id} value={a.name}>
                                    {a.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {hasActiveFilters && (
                        <button
                            type="button"
                            className="btn btn-sm btn-outline-secondary"
                            onClick={clearFilters}
                        >
                            Clear Filters
                        </button>
                    )}
                </div>

                {loading && <BookSkeletonGrid count={3} />}

                {error && <div className="alert alert-danger rounded-3">{error}</div>}

                {!loading && !error && filteredBooks?.length === 0 && (
                    <div className="text-center py-5 surface-card">
                        <h5 className="fw-bold mb-1">No books found</h5>
                        <p className="text-muted mb-3">
                            Try adjusting your search or filter selections.
                        </p>
                        {hasActiveFilters && (
                            <Button variant="primary" onClick={clearFilters}>
                                Reset Filters
                            </Button>
                        )}
                    </div>
                )}

                {!loading && !error && filteredBooks.length > 0 && (
                    <div className="row stagger-grid" key={`${page}-${search}-${selectedCategory}-${selectedAuthor}`}>
                        {filteredBooks.map((book) => (
                            <BookCard
                                key={book.book_id}
                                book={book}
                                onOpen={() => navigate(`/books/${book.book_id}`)}
                            >
                                <Button
                                    variant="success"
                                    className="btn-add-cart w-100"
                                    onClick={() => handleAddToCart(book)}
                                    disabled={book.stock === 0 || addingBookId === book.book_id}
                                >
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <circle cx="8" cy="21" r="1" />
                                        <circle cx="19" cy="21" r="1" />
                                        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                                    </svg>
                                    {book.stock === 0
                                        ? "Out of Stock"
                                        : addingBookId === book.book_id
                                          ? "Adding..."
                                          : "Add to Cart"}
                                </Button>
                            </BookCard>
                        ))}
                    </div>
                )}

                <div className="pagination-bar d-flex justify-content-center align-items-center gap-3 mt-4 mb-3">
                    <button
                        className="btn btn-outline-primary"
                        onClick={handlePrev}
                        disabled={isPrevDisabled}
                    >
                        &larr; Previous
                    </button>
                    <span className="page-indicator">
                        Page {page} of {totalPages}
                    </span>
                    <button
                        className="btn btn-outline-primary"
                        onClick={handleNext}
                        disabled={isNextDisabled}
                    >
                        Next &rarr;
                    </button>
                </div>
            </main>

            <Footer />

            {addedBook && (
                <CartBagOverlay book={addedBook} onSkip={goToCartNow} />
            )}

            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}
        </div>
    );
}

export default Home;
