interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "info" | "purple";
  className?: string;
}

const variantStyles: Record<string, string> = {
  default: "border-white/10 bg-white/5 text-[#9CA3AF]",
  success: "border-[#22C55E]/20 bg-[#22C55E]/10 text-[#22C55E]",
  warning: "border-[#F59E0B]/20 bg-[#F59E0B]/10 text-[#F59E0B]",
  danger: "border-[#EF4444]/20 bg-[#EF4444]/10 text-[#EF4444]",
  info: "border-[#00D4FF]/20 bg-[#00D4FF]/10 text-[#00D4FF]",
  purple: "border-[#8B5CF6]/20 bg-[#8B5CF6]/10 text-[#8B5CF6]",
};

export default function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-medium ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
