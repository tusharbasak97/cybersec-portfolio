"use client";

import { ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  from?: string;
  via?: string;
  to?: string;
  animate?: boolean;
}

export default function GradientText({
  children,
  className = "",
  from = "#00FF9D",
  via = "#00D4FF",
  to = "#2563EB",
  animate = false,
}: GradientTextProps) {
  return (
    <span
      className={`bg-clip-text text-transparent ${
        animate ? "animate-gradient-shift bg-[length:200%_auto]" : ""
      } ${className}`}
      style={{
        backgroundImage: `linear-gradient(135deg, ${from}, ${via}, ${to})`,
      }}
    >
      {children}
    </span>
  );
}
