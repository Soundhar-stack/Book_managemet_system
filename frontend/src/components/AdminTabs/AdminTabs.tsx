import { useLocation, useNavigate } from "react-router-dom";

const ADMIN_LINKS = [
    { label: "Books", path: "/admin/books" },
    { label: "Authors", path: "/author" },
    { label: "Categories", path: "/categories" },
    { label: "Orders", path: "/ordersa" },
];

export function AdminTabs() {
    const navigate = useNavigate();
    const { pathname } = useLocation();

    return (
        <div className="admin-tabs mb-4">
            {ADMIN_LINKS.map((tab) => (
                <button
                    key={tab.path}
                    type="button"
                    className={`admin-tab-btn ${pathname === tab.path ? "active" : ""}`}
                    onClick={() => navigate(tab.path)}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    );
}
