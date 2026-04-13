import { FeedbackShell } from "@/components/feedback/FeedbackShell";

export const metadata = {
  title: "Interview Feedback — Interview Simulator",
};

export default function FeedbackPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <FeedbackShell />
    </main>
  );
}
