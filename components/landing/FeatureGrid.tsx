import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: "🎯",
    title: "Three Question Types",
    description:
      "Practice Behavioral (STAR), Open-ended Case, and Situational Judgment questions to cover every interview format.",
  },
  {
    icon: "⚙️",
    title: "Difficulty Levels",
    description:
      "Choose Easy, Medium, or Hard to match your current preparation stage and progressively challenge yourself.",
  },
  {
    icon: "📋",
    title: "Job Description Mode",
    description:
      "Paste a job description or URL and get questions tailored specifically to that role and company context.",
  },
  {
    icon: "✍️",
    title: "Flexible Answering",
    description:
      "Write a free-form response to practice structuring your thoughts, or choose from AI-generated multiple choice options.",
  },
  {
    icon: "🤖",
    title: "Detailed AI Feedback",
    description:
      "Get strengths, areas for improvement, and a STAR framework breakdown after every answer — not just a score.",
  },
  {
    icon: "👤",
    title: "Personalized Experience",
    description:
      "Questions and feedback adapt to your industry, role, and career goals so every session is relevant to you.",
  },
];

export function FeatureGrid() {
  return (
    <section className="bg-slate-50 py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Everything you need to prepare
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Comprehensive tools that simulate real interview conditions
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Card key={f.title} className="border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="mb-2 text-3xl">{f.icon}</div>
                <CardTitle className="text-lg text-slate-900">{f.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 leading-relaxed">{f.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
