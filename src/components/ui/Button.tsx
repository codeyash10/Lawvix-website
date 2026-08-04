"use client";

import { motion } from "framer-motion";
import { scrollToSection } from "@/lib/scroll";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  type?: "button" | "submit";
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  disableComingSoon?: boolean;
};

const variants = {
  primary:
    "bg-brand text-white hover:bg-[#1a75ff] border border-brand shadow-[0_0_24px_rgba(0,102,255,0.45)]",
  light: "bg-white text-black hover:bg-white/90 border border-white",
  secondary:
    "bg-transparent text-white border border-white/40 hover:bg-white/10 hover:border-white/70",
  outline:
    "bg-transparent text-navy border border-navy/20 hover:border-brand hover:text-brand",
  ghost: "bg-transparent text-navy border border-transparent hover:text-brand",
  dark: "bg-black text-white hover:bg-neutral-800 border border-black",
};

const sizes = {
  sm: "min-h-11 px-6 py-2 text-base rounded-full",
  md: "min-h-11 lg:px-8 lg:py-4 p-3 lg:text-base text-sm rounded-full",
  lg: "min-h-12 px-7 py-3.5 text-sm sm:px-8 sm:py-5 sm:text-base md:text-lg rounded-full",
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
  iconPosition = "left",
  disableComingSoon,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-medium tracking-tight transition-colors duration-300 cursor-pointer",
    variants[variant],
    sizes[size],
    className,
  );

  const content = (
    <>
      {icon && iconPosition === "left" ? icon : null}
      {children}
      {icon && iconPosition === "right" ? icon : null}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        data-coming-soon={disableComingSoon ? "false" : undefined}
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
