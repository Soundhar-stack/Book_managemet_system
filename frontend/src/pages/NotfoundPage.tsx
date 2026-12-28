import { useNavigate } from "react-router-dom";
import { Button } from "../components/Button/Button";

export function NotFound() {
    const navigate = useNavigate();

    return (
        <div className="auth-backdrop">
            <div className="auth-card text-center">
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
                        width="40"
                        height="40"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                    </svg>
                </div>
                <div className="fw-bolder mb-1" style={{ fontSize: "3.2rem", color: "#4f46e5", lineHeight: 1 }}>
                    404
                </div>
                <h4 className="fw-bold mb-2">Page not found</h4>
                <p className="text-muted mb-4">
                    The page you're looking for seems to be missing from our bookshelf.
                </p>
                <Button variant="primary" className="w-100 py-2" onClick={() => navigate("/")}>
                    Back to Bookstore
                </Button>
            </div>
        </div>
    );
}
