// src/components/ui/Card.tsx
"use client";

import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  elevated?: boolean;
}

export const Card = ({ children, className = "", hover = true, elevated = false }: CardProps) => {
  const baseClasses = elevated
    ? "bg-white rounded-lg shadow-lg border border-gray-100"
    : "bg-white rounded-lg shadow-sm border border-gray-200";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hover ? { y: -4, shadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" } : {}}
      transition={{ duration: 0.2 }}
      className={`${baseClasses} p-6 transition-all duration-200 ${className}`}
    >
      {children}
    </motion.div>
  );
};
