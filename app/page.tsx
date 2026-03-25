import { CGPACalculator } from "@/components/cgpa-calculator";

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4 md:p-8">
      <CGPACalculator />
    </main>
  );
}
