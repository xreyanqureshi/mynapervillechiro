import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stars({ count = 5, className }: { count?: number; className?: string }) {
  return (
    <div role="img" className={cn("flex items-center gap-0.5 text-honey-500", className)} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-current" aria-hidden />
      ))}
    </div>
  );
}
