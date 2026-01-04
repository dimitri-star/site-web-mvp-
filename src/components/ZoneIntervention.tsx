import { ArrowRight } from "lucide-react";

interface ZoneInterventionProps {
  cities: string[];
  className?: string;
}

export function ZoneIntervention({ cities, className = "" }: ZoneInterventionProps) {
  // Diviser les villes en deux colonnes
  const midPoint = Math.ceil(cities.length / 2);
  const leftColumn = cities.slice(0, midPoint);
  const rightColumn = cities.slice(midPoint);

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${className}`}>
      <div className="space-y-3">
        {leftColumn.map((city) => (
          <div key={city} className="flex items-center gap-2 text-foreground/80">
            <ArrowRight className="w-4 h-4 text-primary shrink-0" />
            <span className="capitalize">{city}</span>
          </div>
        ))}
      </div>
      <div className="space-y-3">
        {rightColumn.map((city) => (
          <div key={city} className="flex items-center gap-2 text-foreground/80">
            <ArrowRight className="w-4 h-4 text-primary shrink-0" />
            <span className="capitalize">{city}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

