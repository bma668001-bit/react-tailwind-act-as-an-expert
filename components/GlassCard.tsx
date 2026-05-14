import { cn } from "@/lib/utils";

type GlassCardProps = {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
};

export function GlassCard({ children, className, contentClassName }: GlassCardProps) {
  return (
    <div className={cn("border-beam rounded-[28px] p-px", className)}>
      <div className={cn("h-full rounded-[27px] border border-white/10 bg-white/[0.065] p-6 shadow-glass backdrop-blur-2xl", contentClassName)}>
        {children}
      </div>
    </div>
  );
}
