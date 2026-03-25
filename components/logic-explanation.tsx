import { Info } from "lucide-react";

export function LogicExplanation() {
  return (
    <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
      <div className="flex items-start gap-3">
        <Info className="h-5 w-5 text-primary mt-0.5 shrink-0" />
        <div>
          <h3 className="text-sm font-semibold text-primary mb-1">
            How it works
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            This tool calculates your new CGPA by adding the point-gap (Margin)
            of your improved grades to your current total points. The formula
            is:
          </p>
          <p className="text-xs text-muted-foreground mt-2 font-mono bg-secondary/50 p-2 rounded">
            New CGPA = (Total Credits × Current CGPA + Σ(Subject Credits ×
            Margin)) / Total Credits
          </p>
        </div>
      </div>
    </div>
  );
}
