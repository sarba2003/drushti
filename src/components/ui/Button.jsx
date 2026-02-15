"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const variants = {
  primary: "bg-pink-600 text-white hover:bg-pink-700 shadow-lg shadow-pink-200",
  secondary: "bg-pink-50 text-pink-900 hover:bg-pink-100",
  outline: "border-2 border-gray-200 text-gray-900 hover:border-pink-600 hover:text-pink-600",
  ghost: "text-gray-600 hover:text-pink-600 hover:bg-pink-50",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export default function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  onClick,
  type = "button",
  disabled = false,
  icon: Icon,
  ...props
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "rounded-full font-medium transition-colors duration-200 flex items-center justify-center gap-2",
        variants[variant],
        sizes[size],
        disabled && "opacity-50 cursor-not-allowed",
        className
      )}
      onClick={onClick}
      type={type}
      disabled={disabled}
      {...props}
    >
      {Icon && <Icon className="w-5 h-5" />}
      {children}
    </motion.button>
  );
}
