import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import {
    fetchCart,
    updateCartItem,
    deleteCartItem,
    clearCart,
} from "../redux/slices/cartSlice";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/Button/Button";
import { Navbar } from "../components/Navbar/NavBar";
import { ConfirmModal, Toast } from "../components/Toast/Toast";
import { Footer } from "../components/Footer/Footer";

function Cart() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const { items, loading, error } = useAppSelector((state) => state.cart);
    const [removingId, setRemovingId] = useState<number | null>(null);
    const [showClearModal, setShowClearModal] = useState(false);
    const [toast, setToast] = useState<{
        message: string;
        type: "error" | "success" | "warning";
    } | null>(null);

    useEffect(() => {
        dispatch(fetchCart());
    }, [dispatch]);

    const handleIncrease = (cartItemId: number, quantity: number, stock: number) => {
        if (quantity < stock) {
            dispatch(updateCartItem({ cartItemId, quantity: quantity + 1 }));
        } else {
            setToast({ message: `Only ${stock} copies available in stock`, type: "warning" });
        }
    };

    const handleDecrease = (cartItemId: number, quantity: number) => {
        if (quantity > 1) {
            dispatch(updateCartItem({ cartItemId, quantity: quantity - 1 }));
        }
    };

    const handleDelete = (cartItemId: number) => {
        setRemovingId(cartItemId);
        window.setTimeout(async () => {
            await dispatch(deleteCartItem(cartItemId));
            setRemovingId(null);
            setToast({ message: "Removed item from cart", type: "success" });
        }, 200);
    };

    const handleClearCartConfirm = async () => {
        setShowClearModal(false);
        await dispatch(clearCart());
        setToast({ message: "Cart cleared", type: "success" });
    };

    const safeItems = Array.isArray(items) ? items : [];

    const handleCheckout = () => {
        const outOfStockItem = safeItems.find(
            (item) => item.stock === 0 || item.quantity > item.stock
        );
        if (outOfStockItem) {
            setToast({
                message: `"${outOfStockItem.title}" exceeds available stock`,
                type: "error",
            });
            return;
        }
        navigate("/checkout");
    };

    const total = safeItems.reduce(
        (sum, item) => sum + Number(item.price) * item.quantity,
        0
    );
    const itemCount = safeItems.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <div className="app-shell">
            <Navbar>
                <Button variant="outline-light" onClick={() => navigate("/")}>
                    &larr; Continue Shopping
                </Button>
                <Button variant="outline-light" onClick={() => navigate("/orders")}>
                    Orders
                </Button>
            </Navbar>

            <main className="app-main container py-4 page-enter">
                <div className="d-flex flex-wrap justify-content-between align-items-end mb-4 gap-2">
                    <div>
                        <h1 className="fw-bold mb-1" style={{ letterSpacing: "-0.02em" }}>
                            Shopping Cart
                        </h1>
                        <p className="text-muted mb-0">
                            {itemCount === 0
                                ? "Your bag is currently empty"
                                : `${itemCount} item${itemCount === 1 ? "" : "s"} in your bag`}
                        </p>
                    </div>
                    {safeItems.length > 0 && (
                        <Button
                            variant="outline-danger"
                            onClick={() => setShowClearModal(true)}
                            disabled={loading}
                        >
                            Clear Cart
                        </Button>
                    )}
                </div>

                {error && <div className="alert alert-danger rounded-3">{error}</div>}

                {loading && safeItems.length === 0 && (
                    <div className="row g-4">
                        <div className="col-lg-8">
                            {[1, 2].map((n) => (
                                <div key={n} className="surface-card p-4 mb-3">
                                    <div className="skeleton mb-2" style={{ width: "55%", height: 24 }} />
                                    <div className="skeleton mb-3" style={{ width: "30%", height: 18 }} />
                                    <div className="skeleton" style={{ width: "25%", height: 36 }} />
                                </div>
                            ))}
                        </div>
                        <div className="col-lg-4">
                            <div className="surface-card p-4">
                                <div className="skeleton mb-3" style={{ width: "50%", height: 24 }} />
                                <div className="skeleton mb-3" style={{ width: "100%", height: 42 }} />
                            </div>
                        </div>
                    </div>
                )}

                {!loading && safeItems.length === 0 && (
                    <div className="surface-card text-center py-5 px-3">
                        <div
                            className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle float-slow"
                            style={{
                                width: 84,
                                height: 84,
                                background: "#eef2ff",
                                color: "#4f46e5",
                            }}
                        >
                            <svg
                                width="38"
                                height="38"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                                <path d="M3 6h18" />
                                <path d="M16 10a4 4 0 0 1-8 0" />
                            </svg>
                        </div>
                        <h4 className="fw-bold mb-1">Your cart is empty</h4>
                        <p className="text-muted mb-4">
                            Looks like you haven't added any books yet.
                        </p>
                        <Button variant="primary" onClick={() => navigate("/")}>
                            Browse Books
                        </Button>
                    </div>
                )}

                {safeItems.length > 0 && (
                    <div className="row g-4">
                        <div className="col-lg-8 stagger-grid">
                            {safeItems.map((item) => (
                                <div
                                    key={item.cart_item_id}
                                    className={`surface-card p-3 p-md-4 mb-3 cart-item-card ${
                                        removingId === item.cart_item_id ? "cart-item-removing" : ""
                                    }`}
                                >
                                    <div className="d-flex flex-column flex-sm-row justify-content-between gap-3">
                                        <div>
                                            <h5
                                                className="fw-bold mb-1 book-card-clickable"
                                                onClick={() => navigate(`/books/${item.book_id}`)}
                                            >
                                                {item.title}
                                            </h5>
                                            <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                                                <span className="text-muted small">
                                                    ₹{Number(item.price).toLocaleString("en-IN")} each
                                                </span>
                                                <span className="text-muted small">•</span>
                                                {item.stock === 0 ? (
                                                    <span className="book-stock-badge out-of-stock">
                                                        Out of stock
                                                    </span>
                                                ) : item.quantity >= item.stock ? (
                                                    <span className="book-stock-badge low-stock">
                                                        Max stock ({item.stock})
                                                    </span>
                                                ) : (
                                                    <span className="book-stock-badge in-stock">
                                                        {item.stock} available
                                                    </span>
                                                )}
                                            </div>

                                            <div className="d-flex align-items-center gap-3 flex-wrap">
                                                <div className="qty-stepper">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDecrease(
                                                                item.cart_item_id,
                                                                item.quantity
                                                            )
                                                        }
                                                        disabled={item.quantity <= 1 || loading}
                                                    >
                                                        &minus;
                                                    </button>
                                                    <span>{item.quantity}</span>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleIncrease(
                                                                item.cart_item_id,
                                                                item.quantity,
                                                                item.stock
                                                            )
                                                        }
                                                        disabled={loading}
                                                    >
                                                        +
                                                    </button>
                                                </div>

                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() => handleDelete(item.cart_item_id)}
                                                    disabled={loading}
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>

                                        <div className="text-sm-end d-flex flex-sm-column justify-content-between align-items-center align-items-sm-end">
                                            <span className="text-muted small">Subtotal</span>
                                            <span className="fs-4 fw-bolder">
                                                ₹{(Number(item.price) * item.quantity).toLocaleString("en-IN", {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2,
                                                })}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="col-lg-4">
                            <div className="surface-card p-4 cart-summary-sticky">
                                <h5 className="fw-bold mb-3 pb-2 border-bottom">
                                    Order Summary
                                </h5>
                                <div className="d-flex justify-content-between mb-2 text-secondary">
                                    <span>Items ({itemCount})</span>
                                    <span>
                                        ₹{total.toLocaleString("en-IN", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        })}
                                    </span>
                                </div>
                                <div className="d-flex justify-content-between mb-3 text-secondary">
                                    <span>Delivery</span>
                                    <span className="text-success fw-semibold">Free</span>
                                </div>
                                <div className="d-flex justify-content-between align-items-baseline pt-3 border-top mb-4">
                                    <span className="fw-bold">Total</span>
                                    <span className="fs-4 fw-bolder">
                                        ₹{total.toLocaleString("en-IN", {
                                            minimumFractionDigits: 2,
                                            maximumFractionDigits: 2,
                                        })}
                                    </span>
                                </div>
                                <Button
                                    variant="success"
                                    className="btn-add-cart w-100"
                                    onClick={handleCheckout}
                                    disabled={loading}
                                >
                                    Proceed to Checkout &rarr;
                                </Button>
                                <p className="text-muted small text-center mt-3 mb-0">
                                    Have a coupon code? Apply it at checkout.
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </main>

            <Footer />

            {showClearModal && (
                <ConfirmModal
                    title="Clear entire cart?"
                    message="All items will be removed from your shopping bag."
                    confirmLabel="Clear Cart"
                    onConfirm={handleClearCartConfirm}
                    onCancel={() => setShowClearModal(false)}
                />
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

export default Cart;
