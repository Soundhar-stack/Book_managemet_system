import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import { fetchbookById } from "../redux/slices/bookSlice";
import { addToCart, fetchCart } from "../redux/slices/cartSlice";
import { Navbar } from "../components/Navbar/NavBar";
import { Button } from "../components/Button/Button";
import { CartBagOverlay } from "../components/CartBagOverlay/CartBagOverlay";
import { Toast } from "../components/Toast/Toast";
import { Footer } from "../components/Footer/Footer";

function BookDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const { selectedbook, loading, error } = useAppSelector((state) => state.book);
    const { items: cartItems } = useAppSelector((state) => state.cart);
    const [quantity, setQuantity] = useState(1);
    const [adding, setAdding] = useState(false);
    const [showBag, setShowBag] = useState(false);
    const [toast, setToast] = useState<{ message: string; type: "error" | "success" } | null>(null);
    const navTimerRef = useRef<number | null>(null);

    const cartCount = Array.isArray(cartItems)
        ? cartItems.reduce((sum, item) => sum + Number(item.quantity || 0), 0)
        : 0;

    useEffect(() => {
        if (id) {
            dispatch(fetchbookById(Number(id)));
        }
        dispatch(fetchCart());
        setQuantity(1);
    }, [id, dispatch]);

    useEffect(() => {
        return () => {
            if (navTimerRef.current !== null) {
                window.clearTimeout(navTimerRef.current);
            }
        };
    }, []);

    const goToCartNow = () => {
        if (navTimerRef.current !== null) {
            window.clearTimeout(navTimerRef.current);
            navTimerRef.current = null;
        }
        navigate("/cart");
    };

    const handleAddToCart = async () => {
        if (!selectedbook || adding) return;
        setAdding(true);
        const result = await dispatch(
            addToCart({ bookId: selectedbook.book_id, quantity })
        );
        setAdding(false);
        if (addToCart.fulfilled.match(result)) {
            setShowBag(true);
            navTimerRef.current = window.setTimeout(() => {
                navigate("/cart");
            }, 1300);
        } else {
            setToast({
                message: String(result.payload || "Could not add to cart"),
                type: "error",
            });
        }
    };

    const stockClass =
        !selectedbook || selectedbook.stock === 0
            ? "out-of-stock"
            : selectedbook.stock <= 5
              ? "low-stock"
              : "in-stock";

    const stockText =
        !selectedbook || selectedbook.stock === 0
            ? "Out of stock"
            : selectedbook.stock <= 5
              ? `Only ${selectedbook.stock} left`
              : `${selectedbook.stock} in stock`;

    return (
        <div className="app-shell">
            <Navbar>
                <Button variant="outline-light" onClick={() => navigate("/")}>
                    &larr; Books
                </Button>
                <Button variant="outline-light" onClick={() => navigate("/orders")}>
                    Orders
                </Button>
                <Button
                    variant="primary"
                    className="cart-nav-btn"
                    onClick={() => navigate("/cart")}
                >
                    Cart
                    {cartCount > 0 && (
                        <span key={cartCount} className="cart-count-badge">
                            {cartCount}
                        </span>
                    )}
                </Button>
            </Navbar>

            <main className="app-main container py-4 page-enter">
                <button
                    type="button"
                    className="btn btn-link text-decoration-none text-secondary fw-semibold px-0 mb-3"
                    onClick={() => navigate("/")}
                >
                    &larr; Back to All Books
                </button>

                {loading && (
                    <div className="surface-card p-4 p-md-5">
                        <div className="row g-4">
                            <div className="col-md-5">
                                <div className="skeleton" style={{ height: 360, borderRadius: 16 }} />
                            </div>
                            <div className="col-md-7">
                                <div className="skeleton mb-3" style={{ width: "30%", height: 24 }} />
                                <div className="skeleton mb-3" style={{ width: "75%", height: 36 }} />
                                <div className="skeleton mb-4" style={{ width: "45%", height: 20 }} />
                                <div className="skeleton mb-4" style={{ width: "28%", height: 40 }} />
                                <div className="skeleton" style={{ width: "60%", height: 46 }} />
                            </div>
                        </div>
                    </div>
                )}

                {!loading && error && (
                    <div className="alert alert-danger rounded-3">{error}</div>
                )}

                {!loading && !error && !selectedbook && (
                    <div className="surface-card p-5 text-center">
                        <h4 className="fw-bold mb-2">Book not found</h4>
                        <p className="text-muted mb-3">
                            The book you are looking for may have been removed.
                        </p>
                        <Button variant="primary" onClick={() => navigate("/")}>
                            Browse All Books
                        </Button>
                    </div>
                )}

                {!loading && !error && selectedbook && (
                    <div className="surface-card p-4 p-md-5">
                        <div className="row g-4 g-lg-5 align-items-center">
                            <div className="col-md-5">
                                <div className="details-cover-stage">
                                    {selectedbook.image_url ? (
                                        <img
                                            src={selectedbook.image_url}
                                            alt={selectedbook.title}
                                            className="details-cover-img"
                                        />
                                    ) : (
                                        <div className="book-card-placeholder">No Cover</div>
                                    )}
                                </div>
                            </div>

                            <div className="col-md-7">
                                <div className="d-flex align-items-center gap-2 mb-3">
                                    <span className="book-category-badge">
                                        {selectedbook.category}
                                    </span>
                                    <span className={`book-stock-badge ${stockClass}`}>
                                        {stockText}
                                    </span>
                                </div>

                                <h1 className="fw-bold mb-2" style={{ letterSpacing: "-0.02em" }}>
                                    {selectedbook.title}
                                </h1>
                                <p className="text-muted fs-5 mb-4">by {selectedbook.author}</p>

                                <div className="mb-4 pb-3 border-bottom">
                                    <span
                                        className="fw-bolder"
                                        style={{ fontSize: "2rem", color: "#0f172a" }}
                                    >
                                        ₹{Number(selectedbook.price).toLocaleString("en-IN")}
                                    </span>
                                    {selectedbook.isbn && (
                                        <div className="text-muted small mt-1">
                                            ISBN: <span className="fw-semibold">{selectedbook.isbn}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                                    <div className="qty-stepper" aria-label="Quantity selector">
                                        <button
                                            type="button"
                                            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                            disabled={quantity <= 1 || selectedbook.stock === 0}
                                        >
                                            &minus;
                                        </button>
                                        <span>{quantity}</span>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setQuantity((q) =>
                                                    Math.min(selectedbook.stock, q + 1)
                                                )
                                            }
                                            disabled={
                                                quantity >= selectedbook.stock ||
                                                selectedbook.stock === 0
                                            }
                                        >
                                            +
                                        </button>
                                    </div>

                                    <Button
                                        variant="success"
                                        className="btn-add-cart px-4 py-2 flex-grow-1 flex-sm-grow-0"
                                        onClick={handleAddToCart}
                                        disabled={selectedbook.stock === 0 || adding}
                                    >
                                        <svg
                                            width="18"
                                            height="18"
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
                                        {selectedbook.stock === 0
                                            ? "Out of Stock"
                                            : adding
                                              ? "Adding..."
                                              : "Add to Cart"}
                                    </Button>
                                </div>

                                <div className="d-flex flex-wrap gap-3 text-secondary small">
                                    <span>&#10003; Instant stock reservation</span>
                                    <span>&#10003; Coupon discounts at checkout</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <Footer />

            {showBag && selectedbook && (
                <CartBagOverlay book={selectedbook} onSkip={goToCartNow} />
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

export default BookDetails;
