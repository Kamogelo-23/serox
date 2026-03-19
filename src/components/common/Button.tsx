"use client";

import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
}

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  disabled = false,
  className = "",
  type = "button",
}: ButtonProps) {
  const baseStyles = "font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center";

  const variants = {
    primary:
      "bg-gradient-to-r from-accent to-accent-light text-primary hover:shadow-lg hover:shadow-accent-light/50",
    secondary:
      "bg-gradient-to-r from-secondary to-primary text-text-light hover:shadow-lg hover:shadow-accent/30 border border-accent-light/30",
    outline:
      "border-2 border-accent text-accent hover:bg-accent/10",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className} ${
    disabled ? "opacity-50 cursor-not-allowed" : ""
  }`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      type={type}
      className={classes}
    >
      {children}
    </button>
  );
}
