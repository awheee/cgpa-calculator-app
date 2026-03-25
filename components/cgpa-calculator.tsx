"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SubjectRow, gradePoints } from "./subject-row";
import { GradingKey } from "./grading-key";
import { LogicExplanation } from "./logic-explanation";
import { Plus, Calculator, RotateCcw, Loader2, Check } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Instagram } from "lucide-react";

interface Subject {
  id: string;
  credits: number;
  currentGrade: string;
  expectedGrade: string;
}

export function CGPACalculator() {
  const [name, setName] = useState("");
  const [totalCredits, setTotalCredits] = useState<number | "">("");
  const [currentCGPA, setCurrentCGPA] = useState<number | "">("");
  const [subjects, setSubjects] = useState<Subject[]>([
    { id: crypto.randomUUID(), credits: 0, currentGrade: "", expectedGrade: "" },
  ]);
  const [result, setResult] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  const addSubject = () => {
    setSubjects([
      ...subjects,
      { id: crypto.randomUUID(), credits: 0, currentGrade: "", expectedGrade: "" },
    ]);
  };

  const updateSubject = (
    id: string,
    field: "credits" | "currentGrade" | "expectedGrade",
    value: number | string
  ) => {
    setSubjects(
      subjects.map((s) => (s.id === id ? { ...s, [field]: value } : s))
    );
  };

  const removeSubject = (id: string) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter((s) => s.id !== id));
    }
  };

  const calculate = async () => {
    if (!totalCredits || totalCredits <= 0 || !currentCGPA || currentCGPA < 0) {
      setSaveMessage("Please enter valid total credits and current CGPA.");
      return;
    }

    if (!name.trim()) {
      setSaveMessage("Please enter your name.");
      return;
    }

    const validSubjects = subjects.filter(
      (s) => s.credits > 0 && s.currentGrade && s.expectedGrade
    );

    if (validSubjects.length === 0) {
      setSaveMessage("Please add at least one subject with credits and grades.");
      return;
    }

    const currentPoints = totalCredits * currentCGPA;
    
    const improvementPoints = validSubjects.reduce((sum, s) => {
      const currentGradePoints = gradePoints[s.currentGrade] || 0;
      const expectedGradePoints = gradePoints[s.expectedGrade] || 0;
      const improvement = expectedGradePoints - currentGradePoints;
      return sum + s.credits * improvement;
    }, 0);

    const newCGPA = (currentPoints + improvementPoints) / totalCredits;
    const calculatedResult = Math.round(newCGPA * 1000) / 1000;

    setResult(calculatedResult);

    // Auto-save to database
    setIsSaving(true);
    setSaveMessage(null);

    try {
      const supabase = createClient();
      const { error } = await supabase.from("cgpa_records").insert({
        name: name.trim(),
        total_credits: totalCredits,
        current_cgpa: currentCGPA,
        new_cgpa: calculatedResult,
        subjects: validSubjects.map((s) => ({
          credits: s.credits,
          currentGrade: s.currentGrade,
          expectedGrade: s.expectedGrade,
        })),
      });

      if (error) throw error;
      setSaveMessage("Saved!");
    } catch {
      setSaveMessage("");
    } finally {
      setIsSaving(false);
    }
  };

  const reset = () => {
    setName("");
    setTotalCredits("");
    setCurrentCGPA("");
    setSubjects([{ id: crypto.randomUUID(), credits: 0, currentGrade: "", expectedGrade: "" }]);
    setResult(null);
    setSaveMessage(null);
  };

  return (
    <Card className="w-full max-w-2xl bg-card border-border shadow-2xl">
      <CardHeader className="text-center pb-2">
        <CardTitle className="text-2xl md:text-3xl font-bold font-sans text-primary">
          Grade Improvement CGPA Calculator
        </CardTitle>
        <p className="text-primary text-sm tracking-wide font-semibold">VITB</p>
      </CardHeader>
      <CardContent className="space-y-6 pt-4">
        <LogicExplanation />

        {/* Name Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Your Name
          </label>
          <Input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="bg-input border-border"
          />
        </div>

        {/* Current Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Total Credits
            </label>
            <Input
              type="number"
              value={totalCredits}
              onChange={(e) => setTotalCredits(e.target.value ? Number(e.target.value) : "")}
              placeholder="e.g. 117"
              className="bg-input border-border"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">
              Current CGPA
            </label>
            <Input
              type="number"
              step="0.01"
              value={currentCGPA}
              onChange={(e) => setCurrentCGPA(e.target.value ? Number(e.target.value) : "")}
              placeholder="e.g. 9.02"
              className="bg-input border-border"
            />
          </div>
        </div>

        {/* Subjects */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-foreground">
              Subjects for Improvement
            </label>
            <Button
              variant="outline"
              size="sm"
              onClick={addSubject}
              className="text-primary border-primary/50 hover:bg-primary/10 bg-transparent"
            >
              <Plus className="h-4 w-4 mr-1" />
              Add Subject
            </Button>
          </div>
          <div className="space-y-2">
            {subjects.map((subject) => (
              <SubjectRow
                key={subject.id}
                subject={subject}
                onUpdate={updateSubject}
                onRemove={removeSubject}
              />
            ))}
          </div>
        </div>

        <GradingKey />

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            onClick={calculate}
            disabled={isSaving}
            className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {isSaving ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Calculator className="h-4 w-4 mr-2" />
            )}
            {isSaving ? "Saving..." : "Calculate"}
          </Button>
          <Button
            variant="outline"
            onClick={reset}
            className="border-border text-foreground hover:bg-secondary bg-transparent"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
        </div>

        {/* Error Message (shown before result) */}
        {saveMessage && !result && (
          <p className="text-sm text-destructive text-center">{saveMessage}</p>
        )}

        {/* Result */}
        {result !== null && (
          <div className="bg-primary/10 border border-primary/30 rounded-lg p-6 text-center space-y-3">
            <p className="text-sm text-muted-foreground">Your New CGPA</p>
            <p className="text-4xl font-bold text-primary">{result}</p>
            {name && (
              <p className="text-sm text-muted-foreground">
                Calculated for: <span className="text-foreground">{name}</span>
              </p>
            )}
            {saveMessage && (
              <div className="flex items-center justify-center gap-2 pt-2">
                {saveMessage.includes("automatically") && (
                  <Check className="h-4 w-4 text-green-400" />
                )}
                <p
                  className={`text-sm ${
                    saveMessage.includes("automatically")
                      ? "text-green-400"
                      : "text-muted-foreground"
                  }`}
                >
                  {saveMessage}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="text-center pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground">Made by Avi</p>
        </div>
      </CardContent>
    </Card>
  );
}
