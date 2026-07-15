"use client";

import { motion } from "framer-motion";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  type?: "button" | "submit";
  icon?: React.ReactNode;
};

const variants = {
  primary: "bg-black text-white hover:bg-neutral-800 border border-black",
  light: "bg-white text-black hover:bg-neutral-100 border border-white",
  secondary: "bg-transparent text-white border border-white/70 hover:bg-white/10",
  outline: "bg-transparent text-black border border-black hover:bg-black hover:text-white",
  ghost: "bg-transparent text-black border border-transparent hover:underline",
};

const sizes = {
  sm: "min-h-10 px-4 py-2 text-sm",
  md: "min-h-11 px-5 py-3 text-sm sm:px-6",
  lg: "min-h-12 px-6 py-3.5 text-sm sm:px-8 sm:text-base",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  onClick,
  type = "button",
  icon,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-medium tracking-tight transition-colors duration-300 rounded-none cursor-pointer",
    variants[variant],
    sizes[size],
    className,
  );

  const content = (
    <>
      {icon}
      {children}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={(e) => {
          if (onClick) {
            onClick(e);
            return;
          }
          if (href.startsWith("#")) {
            e.preventDefault();
            scrollToSection(href);
          }
        }}
        className={classes}
        whileHover={{ scale: 1.035, y: -1 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      whileHover={{ scale: 1.035, y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 420, damping: 24 }}
    >
      {content}
    </motion.button>
  );
}
