// src/components/ui/Button.tsx
import type { ReactNode } from "react";
import RBButton from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";

interface ButtonProps {
  children: ReactNode;
  type?: "button" | "submit" | "reset";
  variant?: "dark" | "outline-dark";
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

/**
 * Thin wrapper around react-bootstrap's Button so every screen gets the
 * same size/weight/spinner behaviour without repeating classes.
 */
export default function Button({
  children,
  type = "button",
  variant = "dark",
  isLoading = false,
  disabled = false,
  onClick,
  className = "",
}: ButtonProps) {
  return (
    <RBButton
      type={type}
      variant={variant}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`w-100 fw-semibold py-2 rounded-3 d-flex align-items-center justify-content-center gap-2 ${className}`}
    >
      {isLoading && (
        <Spinner animation="border" size="sm" role="status" aria-hidden="true" />
      )}
      <span>{children}</span>
    </RBButton>
  );
}