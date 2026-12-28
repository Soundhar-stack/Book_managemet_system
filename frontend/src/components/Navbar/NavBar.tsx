import { useNavigate } from "react-router-dom";

interface NavBarProps {
    children?: React.ReactNode;
    homePath?: string;
}

export function Navbar({ children, homePath = "/" }: NavBarProps) {
    const navigate = useNavigate();

    return (
        <nav className="navbar navbar-dark app-navbar">
            <div className="container">
                <span
                    className="navbar-brand mb-0 h1"
                    role="button"
                    tabIndex={0}
                    onClick={() => navigate(homePath)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                            navigate(homePath);
                        }
                    }}
                >
                    <span className="nav-brand-icon" aria-hidden="true">
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                        </svg>
                    </span>
                    BookVerse
                </span>
                <div className="d-flex align-items-center gap-2 flex-wrap">
                    {children}
                </div>
            </div>
        </nav>
    );
}
