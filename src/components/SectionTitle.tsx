import { cn } from "../lib/utils";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionTitle({ title, subtitle, centered = false, className }: SectionTitleProps) {
  return (
    <div className={cn("mb-12", centered && "text-center", className)}>
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className={cn("text-lg text-gray-500 max-w-2xl font-medium", centered && "mx-auto")}>
          {subtitle}
        </p>
      )}
      <div className={cn("h-1 w-20 bg-orange-600 rounded-full mt-6", centered && "mx-auto")} />
    </div>
  );
}
