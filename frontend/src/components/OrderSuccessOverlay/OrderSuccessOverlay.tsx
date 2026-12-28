interface OrderSuccessOverlayProps {
    orderId?: number | string;
    onSkip?: () => void;
}

export function OrderSuccessOverlay({
    orderId,
    onSkip,
}: OrderSuccessOverlayProps) {
    return (
        <div
            className="bag-overlay"
            role="status"
            aria-live="polite"
            onClick={onSkip}
        >
            <div className="bag-overlay-card">
                <div className="order-success-circle" aria-hidden="true">
                    <svg
                        width="44"
                        height="44"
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
                <h4 className="bag-overlay-title">Order Confirmed!</h4>
                <p className="bag-overlay-subtitle">
                    {orderId ? `Order #${orderId} placed successfully` : "Thank you for your purchase"}
                </p>
                <span className="bag-overlay-hint">Taking you to your orders…</span>
            </div>
        </div>
    );
}
