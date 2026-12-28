import type { Book } from "../../type/bookType";

interface CartBagOverlayProps {
    book: Book;
    onSkip?: () => void;
}

export function CartBagOverlay({ book, onSkip }: CartBagOverlayProps) {
    return (
        <div
            className="bag-overlay"
            role="status"
            aria-live="polite"
            onClick={onSkip}
        >
            <div className="bag-overlay-card">
                <div className="bag-stage">
                    {/* Layer 1: Bag back handle + dark interior */}
                    <svg
                        className="bag-back"
                        viewBox="0 0 180 180"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path
                            d="M58 62 C58 26, 122 26, 122 62"
                            stroke="#065f46"
                            strokeWidth="10"
                            strokeLinecap="round"
                        />
                        <path
                            d="M36 62 L144 62 L138 78 L42 78 Z"
                            fill="#022c22"
                        />
                    </svg>

                    {/* Layer 2: Book dropping into the bag */}
                    <div className="bag-book-drop">
                        {book.image_url ? (
                            <img
                                src={book.image_url}
                                alt={book.title}
                                className="bag-book-cover"
                            />
                        ) : (
                            <div className="bag-book-fallback">
                                <span>{book.title.slice(0, 12)}</span>
                            </div>
                        )}
                    </div>

                    {/* Layer 3: Bag front body + front handle */}
                    <svg
                        className="bag-front"
                        viewBox="0 0 180 180"
                        fill="none"
                        aria-hidden="true"
                    >
                        <defs>
                            <linearGradient
                                id="bagBodyGrad"
                                x1="0%"
                                y1="0%"
                                x2="100%"
                                y2="100%"
                            >
                                <stop offset="0%" stopColor="#10b981" />
                                <stop offset="55%" stopColor="#059669" />
                                <stop offset="100%" stopColor="#047857" />
                            </linearGradient>
                            <linearGradient
                                id="bagShineGrad"
                                x1="0%"
                                y1="0%"
                                x2="0%"
                                y2="100%"
                            >
                                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.22" />
                                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                            </linearGradient>
                        </defs>

                        {/* Bag front trapezoidal body */}
                        <path
                            d="M34 64 L146 64 L154 156 C154.6 163.5 148.7 170 141.2 170 L38.8 170 C31.3 170 25.4 163.5 26 156 Z"
                            fill="url(#bagBodyGrad)"
                        />
                        {/* Subtle top rim highlight */}
                        <path
                            d="M34 64 L146 64 L147.6 82 L32.4 82 Z"
                            fill="url(#bagShineGrad)"
                        />
                        {/* Front handle */}
                        <path
                            d="M64 68 C64 36, 116 36, 116 68"
                            stroke="#ecfdf5"
                            strokeWidth="7"
                            strokeLinecap="round"
                            opacity="0.92"
                        />
                        {/* Handle eyelets */}
                        <circle cx="64" cy="70" r="5" fill="#065f46" />
                        <circle cx="116" cy="70" r="5" fill="#065f46" />
                    </svg>

                    {/* Layer 4: Success checkmark badge */}
                    <div className="bag-check-badge" aria-hidden="true">
                        <svg
                            width="26"
                            height="26"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M20 6 9 17l-5-5" />
                        </svg>
                    </div>
                </div>

                <h4 className="bag-overlay-title">Added to Your Bag!</h4>
                <p className="bag-overlay-subtitle">{book.title}</p>
                <span className="bag-overlay-hint">Opening your cart…</span>
            </div>
        </div>
    );
}
