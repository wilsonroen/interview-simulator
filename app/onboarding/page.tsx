import { OnboardingForm } from "@/components/onboarding/OnboardingForm";

export const metadata = {
  title: "Set Up Your Profile — Interview Simulator",
};

export default function OnboardingPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <OnboardingForm />
    </main>
  );
}
