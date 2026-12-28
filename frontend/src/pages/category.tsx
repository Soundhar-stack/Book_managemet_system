import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../redux/store/hooks";
import {
    fetchCategories,
    createCategory,
    deleteCategory,
} from "../redux/slices/categorySlice";
import { logout } from "../redux/slices/authSlice";
import { Button } from "../components/Button/Button";
import { Navbar } from "../components/Navbar/NavBar";
import { AdminTabs } from "../components/AdminTabs/AdminTabs";
import { ConfirmModal, Toast } from "../components/Toast/Toast";
import { Footer } from "../components/Footer/Footer";

export function Fetchcate() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { categories, loading, error } = useAppSelector((state) => state.category);
    const [name, setName] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

    useEffect(() => {
        dispatch(fetchCategories());
    }, [dispatch]);

    const handleLogout = () => {
        dispatch(logout());
        navigate("/");
    };

    const handleCreateCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        setSubmitting(true);
        const result = await dispatch(createCategory({ name: name.trim() }));
        if (createCategory.fulfilled.match(result)) {
            setName("");
            setToast({ message: "Category added successfully", type: "success" });
        } else {
            setToast({ message: String(result.payload || "Failed to add category"), type: "error" });
        }
        setSubmitting(false);
    };

    const handleConfirmDelete = async () => {
        if (deleteId === null) return;
        const id = deleteId;
        setDeleteId(null);
        const result = await dispatch(deleteCategory(id));
        if (deleteCategory.fulfilled.match(result)) {
            setToast({ message: "Category deleted", type: "success" });
        } else {
            setToast({ message: String(result.payload || "Failed to delete category"), type: "error" });
        }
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
                        Category Management
                    </h1>
                    <p className="text-muted mb-0">
                        Organize your bookstore into clear genres and topics.
                    </p>
                </div>

                <AdminTabs />

                {error && <div className="alert alert-danger rounded-3">{error}</div>}

                <div className="surface-card p-4 mb-4">
                    <h5 className="fw-bold mb-3">Create Category</h5>
                    <form onSubmit={handleCreateCategory} className="row g-2 align-items-center">
                        <div className="col-md-9 col-sm-8">
                            <input
                                type="text"
                                className="form-control modern-input"
                                placeholder="Enter category name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="col-md-3 col-sm-4">
                            <Button
                                type="submit"
                                variant="success"
                                className="w-100"
                                disabled={submitting}
                            >
                                {submitting ? "Adding..." : "Create Category"}
                            </Button>
                        </div>
                    </form>
                </div>

                <div className="surface-card overflow-hidden">
                    {loading ? (
                        <div className="p-4">
                            <div className="skeleton mb-2" style={{ height: 38 }} />
                            <div className="skeleton mb-2" style={{ height: 38 }} />
                            <div className="skeleton" style={{ height: 38 }} />
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="table modern-table align-middle">
                                <thead>
                                    <tr>
                                        <th style={{ width: 120 }}>ID</th>
                                        <th>Category Name</th>
                                        <th style={{ width: 140 }} className="text-end">
                                            Action
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {Array.isArray(categories) && categories.length > 0 ? (
                                        categories.map((cate) => (
                                            <tr key={cate.category_id}>
                                                <td>
                                                    <span className="badge bg-light text-dark border">
                                                        #{cate.category_id}
                                                    </span>
                                                </td>
                                                <td className="fw-semibold">{cate.name}</td>
                                                <td className="text-end">
                                                    <Button
                                                        variant="outline-danger"
                                                        className="btn-sm"
                                                        onClick={() => setDeleteId(cate.category_id)}
                                                    >
                                                        Delete
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={3} className="text-center text-muted py-4">
                                                No categories found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>

            <Footer />

            {deleteId !== null && (
                <ConfirmModal
                    title="Delete this category?"
                    message="Deleting a category may affect books linked to it."
                    confirmLabel="Delete Category"
                    onConfirm={handleConfirmDelete}
                    onCancel={() => setDeleteId(null)}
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
