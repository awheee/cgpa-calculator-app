"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Trash2 } from "lucide-react";

const gradePoints: Record<string, number> = {
  S: 10,
  A: 9,
  B: 8,
  C: 7,
  D: 6,
  E: 5,
  F: 0,
};

const gradeOptions = ["S", "A", "B", "C", "D", "E", "F"];

interface Subject {
  id: string;
  credits: number;
  currentGrade: string;
  expectedGrade: string;
}

interface SubjectRowProps {
  subject: Subject;
  onUpdate: (id: string, field: "credits" | "currentGrade" | "expectedGrade", value: number | string) => void;
  onRemove: (id: string) => void;
}

export function SubjectRow({ subject, onUpdate, onRemove }: SubjectRowProps) {
  return (
    <div className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
      <div className="flex-1">
        <label className="text-xs text-muted-foreground mb-1 block">
          Credits
        </label>
        <Input
          type="number"
          min="1"
          max="10"
          value={subject.credits || ""}
          onChange={(e) =>
            onUpdate(subject.id, "credits", Number(e.target.value))
          }
          placeholder="e.g. 4"
          className="bg-input border-border"
        />
      </div>
      <div className="flex-1">
        <label className="text-xs text-muted-foreground mb-1 block">
          Current Grade
        </label>
        <Select
          value={subject.currentGrade}
          onValueChange={(value) =>
            onUpdate(subject.id, "currentGrade", value)
          }
        >
          <SelectTrigger className="bg-input border-border">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            {gradeOptions.map((grade) => (
              <SelectItem key={grade} value={grade}>
                {grade} ({gradePoints[grade]} pts)
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex-1">
        <label className="text-xs text-muted-foreground mb-1 block">
          Expected Grade
        </label>
        <Select
          value={subject.expectedGrade}
          onValueChange={(value) =>
            onUpdate(subject.id, "expectedGrade", value)
          }
        >
          <SelectTrigger className="bg-input border-border">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            {gradeOptions.map((grade) => (
              <SelectItem key={grade} value={grade}>
                {grade} ({gradePoints[grade]} pts)
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onRemove(subject.id)}
        className="mt-5 text-muted-foreground hover:text-destructive"
      >
        <Trash2 className="h-4 w-4" />
        <span className="sr-only">Remove subject</span>
      </Button>
    </div>
  );
}

export { gradePoints };
