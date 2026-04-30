import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function TechBadge({
  tech,
  className,
}: {
  tech: string;
  className?: string;
}) {
  return (
    <Badge
      variant="secondary"
      className={cn(
        "rounded-md border border-border/60 bg-muted/40 px-2 py-0.5 font-mono text-[0.7rem] font-normal text-muted-foreground",
        className
      )}
    >
      {tech}
    </Badge>
  );
}
