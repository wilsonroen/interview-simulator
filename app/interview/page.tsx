import { InterviewShell } from "@/components/interview/InterviewShell";

export const metadata = {
  title: "Practice Interview — Interview Simulator",
};

export default function InterviewPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <InterviewShell />
    </main>
  );
}
