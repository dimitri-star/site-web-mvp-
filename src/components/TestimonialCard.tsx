import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  content: string;
  rating?: number;
  date?: string;
}

export function TestimonialCard({ name, content, rating = 5, date }: TestimonialCardProps) {
  return (
    <div className="bg-card rounded-lg p-6 shadow-card border border-border/50 h-full flex flex-col">
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-5 h-5 ${
              i < rating ? "fill-primary text-primary" : "fill-muted text-muted"
            }`}
          />
        ))}
      </div>

      {/* Content */}
      <p className="text-foreground/80 leading-relaxed flex-1">"{content}"</p>

      {/* Author */}
      <div className="mt-4 pt-4 border-t border-border/50">
        <p className="font-semibold text-foreground">{name}</p>
        {date && <p className="text-sm text-muted-foreground">{date}</p>}
      </div>
    </div>
  );
}
