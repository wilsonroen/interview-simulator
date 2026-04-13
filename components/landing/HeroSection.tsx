"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useUserProfile } from "@/hooks/useUserProfile";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const { profile, loaded } = useUserProfile();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-900/30 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="mb-6 bg-blue-500/20 text-blue-300 border-blue-500/30 hover:bg-blue-500/30">
            AI-Powered Interview Prep
          </Badge>
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Ace Your Next{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Interview
            </span>
          </h1>
          <p className="mb-10 text-lg text-slate-300 sm:text-xl leading-relaxed">
            Practice behavioral, case, and situational interview questions with real-time AI
            feedback tailored to your industry and career goals.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href={loaded && profile ? "/interview" : "/onboarding"}
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-blue-600 hover:bg-blue-500 text-white border-transparent px-8 text-base"
              )}
            >
              {loaded && profile ? "Start Practicing" : "Get Started Free"}
            </Link>
            {loaded && profile && (
              <Link
                href="/onboarding"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "border-slate-600 text-slate-300 hover:bg-slate-800 px-8 text-base"
                )}
              >
                Edit Profile
              </Link>
            )}
          </div>
          {loaded && profile && (
            <p className="mt-4 text-sm text-slate-400">
              Personalized for {profile.name} · {profile.role} in {profile.industry}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
