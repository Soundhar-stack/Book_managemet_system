import { useEffect } from "react";

export type ToastType = "success" | "error" | "info" | "warning";

interface ToastProps {
    message: string;
    type?: ToastType;
    onClose: () => void;
    duration?: number;
}

export function Toast({
    message,
    type = "info",
    onClose,
    duration = 3200,
}: ToastProps) {
    useEffect(() => {
        const timer = window.setTimeout(onClose, duration);
        return () => window.clearTimeout(timer);
    }, [onClose, duration, message]);

    return (
        <div className={`app-toast ${type}`} role="alert">
            <span>{message}</span>
            <button
                type="button"
                className="btn-close btn-close-white ms-auto"
                style={{ fontSize: "0.7rem" }}
                aria-label="Close"
                onClick={onClose}
            />
        </div>
    );
}

interface ConfirmModalProps {
    title: string;
    message: string;
    confirmLabel?: string;
    confirmVariant?: "danger" | "primary";
    onConfirm: () => void;
    onCancel: () => void;
}

export function ConfirmModal({
    title,
    message,
    confirmLabel = "Confirm",
    confirmVariant = "danger",
    onConfirm,
    onCancel,
}: ConfirmModalProps) {
    return (
        <div className="modal-backdrop-custom" onClick={onCancel}>
            <div
                className="modal-card-custom"
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="confirm-modal-title"
            >
                <h5 id="confirm-modal-title" className="fw-bold mb-2">
                    {title}
                </h5>
                <p className="text-secondary mb-4" style={{ fontSize: "0.94rem" }}>
                    {message}
                </p>
                <div className="d-flex justify-content-end gap-2">
                    <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        className={`btn btn-${confirmVariant}`}
                        onClick={onConfirm}
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}
