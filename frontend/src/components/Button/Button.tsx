import type React from "react";

export type ButtonVariant =|"primary"|"secondary"|"success"|"danger"| "outline-primary"| "outline-secondary"| "outline-success"|
     "outline-danger"|  "outline-info"| "outline-light"| "outline-dark"|"warning";

export interface ButtonProps {
    children: React.ReactNode;
    type?: "button" | "submit" | "reset";
    variant?: ButtonVariant;
    className?: string;
    onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
    disabled?: boolean;
}

export function Button({
    children,
    type = "button",
    variant = "primary",
    className = "",
    onClick,
    disabled = false,
}: ButtonProps) {
    const variantClass = variant ? `btn-${variant}` : "btn-primary";
    return (
        <button type={type} className={`btn ${variantClass} ${className}`.trim()} onClick={onClick} disabled={disabled}>
            {children} </button>);}
export default Button;
