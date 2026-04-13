import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Interview Simulator — AI-Powered Interview Prep",
  description:
    "Practice behavioral, case, and situational interview questions with real-time AI feedback tailored to your industry and career goals.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <nav className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="mx-auto max-w-6xl px-6 h-14 flex items-center justify-between">
            <Link
              href="/"
              className="font-semibold text-slate-900 text-sm hover:text-blue-600 transition-colors"
            >
              Interview Simulator
            </Link>
            <div className="flex items-center gap-4 text-sm">
              <Link href="/interview" className="text-slate-600 hover:text-slate-900 transition-colors">
                Practice
              </Link>
              <Link
                href="/onboarding"
                className="text-slate-600 hover:text-slate-900 transition-colors"
              >
                Profile
              </Link>
            </div>
          </div>
        </nav>
        <div className="flex-1">{children}</div>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
