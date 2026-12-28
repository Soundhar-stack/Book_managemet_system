import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import { clearCart, fetchCart } from "../redux/slices/cartSlice";
import { updateStock } from "../redux/slices/bookSlice";
import Button from "../components/Button/Button";
import { Navbar } from "../components/Navbar/NavBar";
import { applyCoupon, clearCoupon } from "../redux/slices/couponSlice";
import { useCreateorderItemMutation, useCreateorderMutation } from "../redux/api";
import { OrderSuccessOverlay } from "../components/OrderSuccessOverlay/OrderSuccessOverlay";
import { Toast } from "../components/Toast/Toast";
import { Footer } from "../components/Footer/Footer";

export function Checkout() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { items } = useAppSelector((state) => state.cart);
    const { coupon, loading: couponLoading } = useAppSelector((state) => state.coupon);

    const [couponCode, setCouponCode] = useState("");
    const [couponFeedback, setCouponFeedback] = useState<{
        text: string;
        type: "success" | "error";
    } | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [confirmedOrderId, setConfirmedOrderId] = useState<number | null>(null);
    const [toast, setToast] = useState<{ message: string; type: "error" | "success" } | null>(null);
    const navTimerRef = useRef<number | null>(null);

    const [createOrder] = useCreateorderMutation();
    const [createOrderItem] = useCreateorderItemMutation();

    useEffect(() => {
        dispatch(fetchCart());
        dispatch(clearCoupon());
        return () => {
            if (navTimerRef.current !== null) {
                window.clearTimeout(navTimerRef.current);
            }
        };
    }, [dispatch]);

    const safeItems = Array.isArray(items) ? items : [];

    const total = safeItems.reduce(
        (sum, item) => sum + Number(item.price) * item.quantity,
        0
    );
    const discountt = coupon
        ? coupon.discount_type === "percentage"
            ? (total * Number(coupon.discount_value)) / 100
            : Number(coupon.discount_value)
        : 0;
    const finalTotal = Math.max(0, total - discountt);

    const handleApplyCoupon = async () => {
        const trimmed = couponCode.trim();
        if (!trimmed) {
            setCouponFeedback({ text: "Please enter a coupon code.", type: "error" });
            return;
        }
        const result = await dispatch(applyCoupon(trimmed));
        if (applyCoupon.fulfilled.match(result)) {
            setCouponFeedback({
                text: `Coupon "${trimmed.toUpperCase()}" applied!`,
                type: "success",
            });
        } else {
            setCouponFeedback({
                text: String(result.payload || "Invalid or already used coupon."),
                type: "error",
            });
        }
    };

    const goToOrdersNow = () => {
        if (navTimerRef.current !== null) {
            window.clearTimeout(navTimerRef.current);
            navTimerRef.current = null;
        }
        navigate("/orders");
    };

    const handleBuynow = async () => {
        if (safeItems.length === 0) {
            setToast({ message: "Your cart is empty", type: "error" });
            return;
        }

        setSubmitting(true);
        try {
            const orderRes = await createOrder({
                total_amount: total,
                discount_amount: discountt,
                final_amount: finalTotal,
                coupon_code: coupon ? couponCode.trim() : null,
            }).unwrap();

            const newOrderId = orderRes.order_id;
            for (const item of safeItems) {
                await createOrderItem({
                    order_id: newOrderId,
                    book_id: item.book_id,
                    quantity: item.quantity,
                    price: Number(item.price),
                }).unwrap();
                const remainingStock = Math.max(0, item.stock - item.quantity);
                await dispatch(updateStock({ id: item.book_id, stock: remainingStock }));
            }

            await dispatch(clearCart());
            setConfirmedOrderId(newOrderId);
            navTimerRef.current = window.setTimeout(() => {
                navigate("/orders");
            }, 1500);
        } catch (err) {
            console.error(err);
            setToast({
                message: "Failed to complete purchase. Please try again.",
                type: "error",
            });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="app-shell">
            <Navbar>
                <Button variant="outline-light" onClick={() => navigate("/cart")}>
                    &larr; Back to Cart
                </Button>
            </Navbar>

            <main className="app-main container py-4 page-enter">
                <div className="checkout-stepper mb-4">
                    <div className="checkout-step done">
                        <span className="checkout-step-dot">&#10003;</span>
                        <span>Cart</span>
                    </div>
                    <span className="checkout-step-line done" />
                    <div className={`checkout-step ${confirmedOrderId ? "done" : "active"}`}>
                        <span className="checkout-step-dot">
                            {confirmedOrderId ? "✓" : "2"}
                        </span>
                        <span>Checkout</span>
                    </div>
                    <span className={`checkout-step-line ${confirmedOrderId ? "done" : ""}`} />
                    <div className={`checkout-step ${confirmedOrderId ? "done" : ""}`}>
                        <span className="checkout-step-dot">
                            {confirmedOrderId ? "✓" : "3"}
                        </span>
                        <span>Confirmed</span>
                    </div>
                </div>

                <h1 className="fw-bold mb-4" style={{ letterSpacing: "-0.02em" }}>
                    Checkout
                </h1>

                <div className="row g-4">
                    <div className="col-lg-8">
                        <div className="surface-card p-4 mb-4">
                            <h5 className="fw-bold mb-3">Order Items</h5>
                            {safeItems.length === 0 ? (
                                <p className="text-muted mb-0">No items in cart.</p>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table modern-table align-middle">
                                        <thead>
                                            <tr>
                                                <th>Book</th>
                                                <th className="text-center">Qty</th>
                                                <th className="text-end">Price</th>
                                                <th className="text-end">Subtotal</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {safeItems.map((item) => (
                                                <tr key={item.cart_item_id}>
                                                    <td className="fw-semibold">{item.title}</td>
                                                    <td className="text-center">{item.quantity}</td>
                                                    <td className="text-end">
                                                        ₹{Number(item.price).toFixed(2)}
                                                    </td>
                                                    <td className="text-end fw-bold">
                                                        ₹{(Number(item.price) * item.quantity).toFixed(2)}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>

                        <div className="surface-card p-4">
                            <h5 className="fw-bold mb-3">Apply Coupon</h5>
                            <div className="d-flex flex-column flex-sm-row gap-2">
                                <input
                                    type="text"
                                    className="form-control modern-input"
                                    placeholder="Enter coupon code (e.g. SAVE10)"
                                    value={couponCode}
                                    onChange={(e) => setCouponCode(e.target.value)}
                                />
                                <Button
                                    variant="primary"
                                    className="text-nowrap px-4"
                                    onClick={handleApplyCoupon}
                                    disabled={couponLoading}
                                >
                                    {couponLoading ? "Checking..." : "Apply Coupon"}
                                </Button>
                            </div>
                            {couponFeedback && (
                                <p
                                    className={`small fw-semibold mt-2 mb-0 ${
                                        couponFeedback.type === "success"
                                            ? "text-success"
                                            : "text-danger"
                                    }`}
                                >
                                    {couponFeedback.text}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="col-lg-4">
                        <div className="surface-card p-4 cart-summary-sticky">
                            <h5 className="fw-bold mb-3 pb-2 border-bottom">
                                Payment Summary
                            </h5>
                            <div className="d-flex justify-content-between mb-2 text-secondary">
                                <span>Subtotal</span>
                                <span>₹{total.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2 text-success">
                                <span>Discount</span>
                                <span>-₹{discountt.toFixed(2)}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-3 text-secondary">
                                <span>Delivery</span>
                                <span className="text-success fw-semibold">Free</span>
                            </div>
                            <div className="d-flex justify-content-between align-items-baseline pt-3 border-top mb-4">
                                <span className="fw-bold">Final Total</span>
                                <span className="fs-3 fw-bolder">
                                    ₹{finalTotal.toFixed(2)}
                                </span>
                            </div>
                            <Button
                                variant="success"
                                className="btn-add-cart w-100 py-2"
                                onClick={handleBuynow}
                                disabled={submitting || safeItems.length === 0}
                            >
                                {submitting ? "Placing Order..." : "Buy Now"}
                            </Button>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />

            {confirmedOrderId !== null && (
                <OrderSuccessOverlay
                    orderId={confirmedOrderId}
                    onSkip={goToOrdersNow}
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
