import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useGetorderQuery } from "../redux/api";
import { useAppDispatch } from "../redux/store/hooks";
import { logout } from "../redux/slices/authSlice";
import { Navbar } from "../components/Navbar/NavBar";
import { Button } from "../components/Button/Button";
import { BookCard } from "../components/Card/Card";
import { AdminTabs } from "../components/AdminTabs/AdminTabs";
import { BookSkeletonGrid } from "../components/BookSkeleton/BookSkeleton";
import { Footer } from "../components/Footer/Footer";

export function OrdersA() {
    const [page, setPage] = useState(1);
    const limit = 3;
    const { data, isLoading, isError } = useGetorderQuery({ page, limit });
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    const handleLogout = () => {
        dispatch(logout());
        navigate("/");
    };

    return (
        <div className="app-shell">
            <Navbar homePath="/admin/books">
                <Button variant="outline-light" onClick={() => navigate("/")}>
                    View Storefront
                </Button>
                <Button variant="danger" onClick={handleLogout}>
                    Logout
                </Button>
            </Navbar>

            <main className="app-main container py-4 page-enter">
                <div className="mb-3">
                    <h1 className="fw-bold mb-1" style={{ letterSpacing: "-0.02em" }}>
                        Customer Orders
                    </h1>
                    <p className="text-muted mb-0">
                        Review completed orders and purchased quantities.
                    </p>
                </div>

                <AdminTabs />

                {isLoading && <BookSkeletonGrid count={3} />}

                {isError && (
                    <div className="alert alert-danger rounded-3">
                        Something went wrong while loading orders.
                    </div>
                )}

                {!isLoading && !isError && (!data?.order || data.order.length === 0) && (
                    <div className="surface-card text-center py-5">
                        <h4 className="fw-bold mb-1">No orders yet</h4>
                        <p className="text-muted mb-0">
                            Customer purchases will show up here.
                        </p>
                    </div>
                )}

                {!isLoading && !isError && data?.order && data.order.length > 0 && (
                    <>
                        <div className="row stagger-grid" key={page}>
                            {data.order.map((order) => (
                                <BookCard
                                    key={order.order_item_id}
                                    hideStock
                                    badge="Confirmed"
                                    book={{
                                        book_id: order.book_id,
                                        title: order.title,
                                        author: order.author,
                                        category: order.category,
                                        price: Number(order.price),
                                        stock: order.quantity,
                                        image_url: order.image_url,
                                        created_at: order.created_at,
                                        updated_at: order.created_at,
                                    }}
                                >
                                    <div className="d-flex justify-content-between small text-secondary">
                                        <span>Order ID</span>
                                        <span className="fw-bold text-dark">#{order.order_id}</span>
                                    </div>
                                    <div className="d-flex justify-content-between small text-secondary">
                                        <span>Purchased Qty</span>
                                        <span className="fw-bold text-dark">{order.quantity}</span>
                                    </div>
                                    <div className="d-flex justify-content-between small text-secondary pt-2 border-top">
                                        <span>Subtotal</span>
                                        <span className="fw-bold text-primary">
                                            ₹{(Number(order.price) * order.quantity).toFixed(2)}
                                        </span>
                                    </div>
                                    {order.created_at && (
                                        <small className="text-muted d-block mt-1">
                                            Ordered on {new Date(order.created_at).toLocaleDateString()}
                                        </small>
                                    )}
                                </BookCard>
                            ))}
                        </div>

                        <div className="pagination-bar d-flex justify-content-center align-items-center gap-3 mt-4 mb-3">
                            <button
                                className="btn btn-outline-primary"
                                onClick={() => setPage(page - 1)}
                                disabled={page <= 1}
                            >
                                &larr; Previous
                            </button>
                            <span className="page-indicator">
                                Page {page} of {data.totalPages}
                            </span>
                            <button
                                className="btn btn-outline-primary"
                                onClick={() => setPage(page + 1)}
                                disabled={page >= data.totalPages}
                            >
                                Next &rarr;
                            </button>
                        </div>
                    </>
                )}
            </main>

            <Footer />
        </div>
    );
}
