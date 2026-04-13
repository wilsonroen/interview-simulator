"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useUserProfile } from "@/hooks/useUserProfile";
import type { UserProfile } from "@/lib/types";
import { toast } from "sonner";

const INDUSTRIES = [
  "Technology / Software",
  "Finance / Banking",
  "Consulting",
  "Healthcare",
  "Education",
  "Marketing / Advertising",
  "Product Management",
  "Data Science / AI",
  "Engineering (non-software)",
  "Law",
  "Government / Policy",
  "Non-profit",
  "Other",
];

export function OnboardingForm() {
  const router = useRouter();
  const { profile, saveProfile } = useUserProfile();

  const [form, setForm] = useState<UserProfile>({
    name: profile?.name ?? "",
    industry: profile?.industry ?? "",
    role: profile?.role ?? "",
    yearsOfExperience: profile?.yearsOfExperience ?? 0,
    careerGoals: profile?.careerGoals ?? "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof UserProfile, string>>>({});

  function validate(): boolean {
    const e: Partial<Record<keyof UserProfile, string>> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.industry) e.industry = "Please select your industry";
    if (!form.role.trim()) e.role = "Current role is required";
    if (form.yearsOfExperience < 0 || form.yearsOfExperience > 50)
      e.yearsOfExperience = "Please enter a valid number of years (0–50)";
    if (!form.careerGoals.trim()) e.careerGoals = "Career goals are required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    saveProfile(form);
    toast.success("Profile saved! Let's get started.");
    router.push("/interview");
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-16">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900">Set Up Your Profile</h1>
        <p className="mt-2 text-slate-600">
          Tell us about yourself so we can tailor every question and feedback to your specific context.
        </p>
      </div>

      <Card className="border-slate-200 shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl">Your Background</CardTitle>
          <CardDescription>
            This information stays in your browser and is never stored on any server.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                placeholder="e.g. Alex Johnson"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {errors.name && <p className="text-sm text-red-500">{errors.name}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="industry">Industry</Label>
              <Select
                value={form.industry}
                onValueChange={(v) => setForm({ ...form, industry: v ?? "" })}
              >
                <SelectTrigger id="industry">
                  <SelectValue placeholder="Select your industry" />
                </SelectTrigger>
                <SelectContent>
                  {INDUSTRIES.map((ind) => (
                    <SelectItem key={ind} value={ind}>
                      {ind}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.industry && <p className="text-sm text-red-500">{errors.industry}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="role">Current Role / Title</Label>
              <Input
                id="role"
                placeholder="e.g. Software Engineer, Product Manager, Student"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              />
              {errors.role && <p className="text-sm text-red-500">{errors.role}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="years">Years of Experience</Label>
              <Input
                id="years"
                type="number"
                min={0}
                max={50}
                placeholder="0"
                value={form.yearsOfExperience}
                onChange={(e) =>
                  setForm({ ...form, yearsOfExperience: parseInt(e.target.value, 10) || 0 })
                }
              />
              {errors.yearsOfExperience && (
                <p className="text-sm text-red-500">{errors.yearsOfExperience}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="goals">Career Goals</Label>
              <Textarea
                id="goals"
                placeholder="e.g. Transition into a senior engineering role at a fintech company. I want to lead cross-functional teams and eventually move into engineering management."
                rows={4}
                value={form.careerGoals}
                onChange={(e) => setForm({ ...form, careerGoals: e.target.value })}
              />
              {errors.careerGoals && (
                <p className="text-sm text-red-500">{errors.careerGoals}</p>
              )}
            </div>

            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white">
              Save Profile & Start Practicing
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
