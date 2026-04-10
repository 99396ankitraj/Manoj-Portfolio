import { CheckCircle2 } from "lucide-react";

export function ExperienceSection() {
  const experiences = [
    {
      role: "Python Backend Developer",
      company: "WhatBytes",
      period: "Nov 2025 – Present",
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
      period: "May 2024 – Apr 2025",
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
    <section id="experience" className="py-20 md:py-32 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Professional Experience
          </h2>
          <p className="text-lg text-muted-foreground mb-16">
            Building scalable systems and solving complex problems in production environments.
          </p>

          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-white to-blue-50 rounded-xl p-8 border border-purple-200 hover:shadow-xl hover:border-blue-300 transition-all"
              >
                <div className="flex items-start justify-between mb-4 flex-col sm:flex-row">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">
                      {exp.role}
                    </h3>
                    <p className="text-primary font-semibold">
                      {exp.company} • {exp.type}
                    </p>
                  </div>
                  <div className="text-right mt-4 sm:mt-0">
                    <p className="text-sm font-medium text-muted-foreground">
                      {exp.period}
                    </p>
                    <p className="text-sm text-muted-foreground">{exp.location}</p>
                  </div>
                </div>

                <ul className="space-y-3">
                  {exp.highlights.map((highlight, i) => (
                    <li key={i} className="flex gap-3 text-foreground">
                      <CheckCircle2
                        size={20}
                        className="text-primary flex-shrink-0 mt-1"
                      />
                      <span>{highlight}</span>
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
