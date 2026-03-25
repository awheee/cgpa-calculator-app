export function GradingKey() {
  const grades = [
    { grade: "S", points: 10, description: "Outstanding" },
    { grade: "A", points: 9, description: "Excellent" },
    { grade: "B", points: 8, description: "Very Good" },
    { grade: "C", points: 7, description: "Good" },
    { grade: "D", points: 6, description: "Average" },
    { grade: "E", points: 5, description: "Below Average" },
    { grade: "F", points: 0, description: "Fail" },
  ];

  return (
    <div className="bg-secondary/30 rounded-lg p-4 border border-border">
      <h3 className="text-sm font-semibold text-primary mb-3">Grading Key</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
        {grades.map(({ grade, points, description }) => (
          <div
            key={grade}
            className="flex justify-between px-2 py-1.5 bg-secondary/50 rounded"
          >
            <span className="font-medium text-foreground">{grade}</span>
            <span className="text-muted-foreground">
              {points} pts
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
