import { CheckCircle2 } from "lucide-react";

export function ExperienceSection() {
  const experiences = [
    {
      role: "Python Backend Developer",
      company: "WhatBytes",
      period: "Nov 2025 - Present",
      type: "Internship",
      location: "Remote",
      highlights: [
        "Architected scalable backend APIs using Python and Django, streamlining core services for authentication and messaging for 1,000+ potential concurrent users",
        "Engineered a high-performance recommendation engine that improved content relevance by 25% through optimized PostgreSQL queries",
        "Automated AI workflows via OpenAI APIs, reducing lead enrichment manual labor by 40%",
        "Designed end-to-end data pipelines featuring exponential backoff retries, ensuring 99.9% data ingestion reliability",
        "Implemented scraping systems using Scrapy and Playwright to extract high-fidelity metadata from 50+ unique dynamic websites daily",
      ],
    },
    {
      role: "Python Full Stack Developer",
      company: "QSpiders Training Program",
      period: "May 2024 - Apr 2025",
      type: "Training Program",
      location: "Remote",
      highlights: [
        "Executed 5 full-stack projects, mastering Python and Django to build production-ready apps with complex relational database schemas",
        "Optimized secure REST APIs and authentication systems, decreasing data-flow latency by 20%",
        "Improved overall user response times through architectural optimization",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-white py-12 md:py-20"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-700">
              Timeline
            </p>
            <h2 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">
              Professional Experience
            </h2>
            <p className="mb-16 text-lg text-slate-600">
              Building scalable systems and solving complex problems in production environments.
            </p>
          </div>

          <div className="grid gap-8 xl:grid-cols-2">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-[0_18px_45px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:shadow-[0_22px_55px_rgba(59,130,246,0.12)] md:p-10"
              >
                <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <p className="mb-3 inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-700">
                      {exp.type}
                    </p>
                    <h3 className="text-2xl font-bold text-slate-900">{exp.role}</h3>
                    <p className="mt-1 text-sm font-semibold text-cyan-700">
                      {exp.company} <span className="text-slate-400">-</span>{" "}
                      {exp.location}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-sm font-medium text-slate-600">{exp.period}</p>
                    <p className="text-sm text-slate-500">{exp.location}</p>
                  </div>
                </div>

                <ul className="space-y-3">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="flex gap-3 text-slate-700">
                      <CheckCircle2
                        size={20}
                        className="mt-1 flex-shrink-0 text-cyan-600"
                      />
                      <span className="leading-relaxed">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
