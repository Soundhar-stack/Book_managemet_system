export function Footer() {
    return (
        <footer className="app-footer">
            <div className="container d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
                <span className="fw-semibold text-white">BookVerse</span>
                <span>&copy; {new Date().getFullYear()} Book Management System. All rights reserved.</span>
            </div>
        </footer>
    );
}
