import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Book } from "../type/bookType";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import {
    createBook,
    updateBook,
    deleteBook,
    fetchBooks,
    fetchbookById,
    setPage,
} from "../redux/slices/bookSlice";
import { fetchAuthor } from "../redux/slices/authorSlice";
import { fetchCategories } from "../redux/slices/categorySlice";
import { logout } from "../redux/slices/authSlice";
import { Button } from "../components/Button/Button";
import { BookCard } from "../components/Card/Card";
import { Navbar } from "../components/Navbar/NavBar";
import { Input } from "../components/Input/Input";
import { Select } from "../components/Select/Select";
import { AdminTabs } from "../components/AdminTabs/AdminTabs";
import { BookSkeletonGrid } from "../components/BookSkeleton/BookSkeleton";
import { ConfirmModal, Toast } from "../components/Toast/Toast";
import { Footer } from "../components/Footer/Footer";

export function AdminBooks() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { books, loading, error, page, limit, totalPages, totalBooks } =
        useAppSelector((state) => state.book);
    const { authors } = useAppSelector((state) => state.author);
    const { categories } = useAppSelector((state) => state.category);

    const [search, setsearch] = useState("");
    const [title, setTitle] = useState("");
    const [isbn, setIsbn] = useState("");
    const [authorId, setAuthorId] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [editId, setEditId] = useState<number | null>(null);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

    useEffect(() => {
        dispatch(fetchBooks({ page, limit, search }));
        dispatch(fetchAuthor());
        dispatch(fetchCategories());
    }, [dispatch, page, limit, search]);

    const safeBooks = Array.isArray(books) ? books : [];
    const safeAuthors = Array.isArray(authors) ? authors : [];
    const safeCategories = Array.isArray(categories) ? categories : [];

    const lowStockCount = safeBooks.filter((b) => b && b.stock > 0 && b.stock <= 5).length;
    const outOfStockCount = safeBooks.filter((b) => b && b.stock === 0).length;

    const resetForm = () => {
        setEditId(null);
        setTitle("");
        setIsbn("");
        setAuthorId("");
        setCategoryId("");
        setPrice("");
        setStock("");
        setImageUrl("");
    };

    const handleLogout = () => {
        dispatch(logout());
        navigate("/");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const bookData = {
            title,
            isbn,
            authorId: Number(authorId),
            categoryId: Number(categoryId),
            price: Number(price),
            stock: Number(stock),
            imageUrl: imageUrl.trim() || undefined,
        };
        if (editId === null) {
            const res = await dispatch(createBook(bookData));
            if (createBook.fulfilled.match(res)) {
                setToast({ message: "Book created successfully", type: "success" });
                resetForm();
                dispatch(fetchBooks({ page, limit, search }));
            } else {
                setToast({ message: String(res.payload || "Failed to create book"), type: "error" });
            }
        } else {
            const res = await dispatch(updateBook({ id: editId, bookData }));
            if (updateBook.fulfilled.match(res)) {
                setToast({ message: "Book updated successfully", type: "success" });
                resetForm();
                dispatch(fetchBooks({ page, limit, search }));
            } else {
                setToast({ message: String(res.payload || "Failed to update book"), type: "error" });
            }
        }
    };

    const handleEdit = async (book: Book) => {
        const result = await dispatch(fetchbookById(book.book_id));
        if (fetchbookById.fulfilled.match(result)) {
            const data = result.payload;
            setEditId(data.book_id);
            setTitle(data.title);
            setIsbn(data.isbn);
            setAuthorId(String(data.author_id));
            setCategoryId(String(data.category_id));
            setPrice(String(data.price));
            setStock(String(data.stock));
            setImageUrl(data.image_url || "");
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    const handleConfirmDelete = async () => {
        if (deleteId === null) return;
        const id = deleteId;
        setDeleteId(null);
        const res = await dispatch(deleteBook(id));
        if (deleteBook.fulfilled.match(res)) {
            setToast({ message: "Book deleted", type: "success" });
            dispatch(fetchBooks({ page, limit, search }));
        } else {
            setToast({ message: String(res.payload || "Failed to delete book"), type: "error" });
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
                        Admin Dashboard
                    </h1>
                    <p className="text-muted mb-0">
                        Manage your catalog inventory, pricing, and book covers.
                    </p>
                </div>

                <AdminTabs />

                <div className="row g-3 mb-4">
                    <div className="col-sm-4">
                        <div className="stat-card">
                            <div className="stat-icon" style={{ background: "#eef2ff", color: "#4f46e5" }}>
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                                </svg>
                            </div>
                            <div>
                                <div className="stat-value">{totalBooks}</div>
                                <div className="stat-label">Total Books</div>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-4">
                        <div className="stat-card">
                            <div className="stat-icon" style={{ background: "#fffbeb", color: "#b45309" }}>
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                                    <path d="M12 9v4" />
                                    <path d="M12 17h.01" />
                                </svg>
                            </div>
                            <div>
                                <div className="stat-value">{lowStockCount}</div>
                                <div className="stat-label">Low Stock (on page)</div>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-4">
                        <div className="stat-card">
                            <div className="stat-icon" style={{ background: "#fef2f2", color: "#b91c1c" }}>
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="m15 9-6 6" />
                                    <path d="m9 9 6 6" />
                                </svg>
                            </div>
                            <div>
                                <div className="stat-value">{outOfStockCount}</div>
                                <div className="stat-label">Out of Stock (on page)</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="surface-card p-4 mb-5">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h4 className="fw-bold mb-0">
                            {editId ? "Update Book" : "Add New Book"}
                        </h4>
                        {editId && (
                            <Button variant="outline-secondary" onClick={resetForm}>
                                Cancel Edit
                            </Button>
                        )}
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <Input
                                    label="Title"
                                    required
                                    placeholder="e.g. Clean Code"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                />
                            </div>
                            <div className="col-md-6">
                                <Input
                                    label="ISBN"
                                    required
                                    placeholder="e.g. 9780132350884"
                                    value={isbn}
                                    onChange={(e) => setIsbn(e.target.value)}
                                />
                            </div>
                            <div className="col-md-6">
                                <Select
                                    label="Author"
                                    value={authorId}
                                    required
                                    onChange={(e) => setAuthorId(e.target.value)}
                                    options={safeAuthors.map((author) => ({
                                        value: String(author.author_id),
                                        label: author.name,
                                    }))}
                                />
                            </div>
                            <div className="col-md-6">
                                <Select
                                    label="Category"
                                    value={categoryId}
                                    required
                                    onChange={(e) => setCategoryId(e.target.value)}
                                    options={safeCategories.map((cate) => ({
                                        value: String(cate.category_id),
                                        label: cate.name,
                                    }))}
                                />
                            </div>
                            <div className="col-md-3">
                                <Input
                                    label="Price (₹)"
                                    required
                                    placeholder="450"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                />
                            </div>
                            <div className="col-md-3">
                                <Input
                                    label="Stock"
                                    required
                                    placeholder="15"
                                    value={stock}
                                    onChange={(e) => setStock(e.target.value)}
                                />
                            </div>
                            <div className="col-md-6">
                                <Input
                                    label="Image URL"
                                    placeholder="https://..."
                                    value={imageUrl}
                                    onChange={(e) => setImageUrl(e.target.value)}
                                />
                            </div>
                        </div>

                        {imageUrl && (
                            <div className="mt-3 p-3 bg-light rounded-3 d-inline-flex align-items-center gap-3">
                                <img
                                    src={imageUrl}
                                    alt="Cover preview"
                                    style={{ height: 96, borderRadius: 6, objectFit: "contain" }}
                                />
                                <span className="small text-muted">Cover preview</span>
                            </div>
                        )}

                        <div className="mt-3">
                            <Button type="submit" variant="primary" disabled={loading} className="px-4">
                                {editId ? "Update Book" : "Create Book"}
                            </Button>
                        </div>
                    </form>
                </div>

                {error && <div className="alert alert-danger rounded-3">{error}</div>}

                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-3">
                    <h4 className="fw-bold mb-0">Catalog Books</h4>
                    <div className="search-input-wrap" style={{ maxWidth: 320 }}>
                        <svg
                            className="search-icon"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.3-4.3" />
                        </svg>
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search catalog..."
                            value={search}
                            onChange={(e) => {
                                setsearch(e.target.value);
                                dispatch(setPage(1));
                            }}
                        />
                    </div>
                </div>

                {loading ? (
                    <BookSkeletonGrid count={3} />
                ) : (
                    <div className="row stagger-grid" key={`${page}-${search}`}>
                        {safeBooks.filter(Boolean).map((book) => (
                            <BookCard key={book.book_id} book={book}>
                                <div className="d-flex gap-2">
                                    <Button
                                        variant="outline-primary"
                                        className="btn-sm flex-fill"
                                        onClick={() => handleEdit(book)}
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        variant="outline-danger"
                                        className="btn-sm flex-fill"
                                        onClick={() => setDeleteId(book.book_id)}
                                    >
                                        Delete
                                    </Button>
                                </div>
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

            {deleteId !== null && (
                <ConfirmModal
                    title="Delete this book?"
                    message="This action will remove the book from your catalog."
                    confirmLabel="Delete Book"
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
