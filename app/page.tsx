import { HeroSection } from "@/components/landing/HeroSection";
import { FeatureGrid } from "@/components/landing/FeatureGrid";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <HeroSection />
      <FeatureGrid />
      <section className="bg-gradient-to-br from-blue-600 to-blue-700 py-20 px-6 text-white text-center">
        <h2 className="text-3xl font-bold sm:text-4xl mb-4">Ready to start?</h2>
        <p className="text-blue-100 text-lg mb-8 max-w-xl mx-auto">
          Set up your profile once and get personalized questions every time.
        </p>
        <Link
          href="/onboarding"
          className={cn(
            buttonVariants({ size: "lg" }),
            "bg-white text-blue-700 hover:bg-blue-50 border-transparent font-semibold px-10 text-base"
          )}
        >
          Create Your Profile
        </Link>
      </section>
    </main>
  );
}
