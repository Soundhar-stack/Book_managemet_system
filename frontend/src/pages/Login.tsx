import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../redux/store/hooks";
import { loginUser } from "../redux/slices/authSlice";

export function Login() {
    const [email, setemail] = useState("");
    const [password, setpassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [shakeKey, setShakeKey] = useState(0);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const { loading, error } = useAppSelector((state) => state.auth);

    const handlelogin = async (e: React.FormEvent) => {
        e.preventDefault();
        const result = await dispatch(loginUser({ email, password }));

        if (loginUser.fulfilled.match(result)) {
            navigate("/admin/books");
        } else {
            setShakeKey((k) => k + 1);
        }
    };

    return (
        <div className="auth-backdrop">
            <div className={`auth-card ${error ? "shake-error" : ""}`} key={shakeKey}>
                <div className="text-center mb-4">
                    <div
                        className="nav-brand-icon mx-auto mb-3"
                        style={{ width: 52, height: 52, borderRadius: 16 }}
                        aria-hidden="true"
                    >
                        <svg
                            width="26"
                            height="26"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                        </svg>
                    </div>
                    <h2 className="fw-bold mb-1" style={{ letterSpacing: "-0.02em" }}>
                        Admin Login
                    </h2>
                    <p className="text-muted small mb-0">
                        Sign in to manage books, authors, categories, and orders.
                    </p>
                </div>

                {error && (
                    <div className="alert alert-danger py-2 small rounded-3">
                        {error}
                    </div>
                )}

                <form onSubmit={handlelogin}>
                    <div className="mb-3">
                        <label htmlFor="login-email" className="form-label fw-semibold small">
                            Email Address
                        </label>
                        <input
                            id="login-email"
                            type="email"
                            className="form-control modern-input py-2"
                            placeholder="admin@example.com"
                            value={email}
                            onChange={(e) => setemail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="login-password" className="form-label fw-semibold small">
                            Password
                        </label>
                        <div className="input-group">
                            <input
                                id="login-password"
                                type={showPassword ? "text" : "password"}
                                className="form-control modern-input py-2"
                                placeholder="Enter password"
                                value={password}
                                onChange={(e) => setpassword(e.target.value)}
                                required
                            />
                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() => setShowPassword((prev) => !prev)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100 py-2 mb-3"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>

                    <button
                        type="button"
                        className="btn btn-link text-decoration-none text-secondary w-100 small fw-semibold"
                        onClick={() => navigate("/")}
                    >
                        &larr; Back to Bookstore
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;
