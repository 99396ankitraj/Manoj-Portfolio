export function SkillsSection() {
  const skillCategories = [
    {
      category: "Languages",
      skills: ["Python (Expert)", "SQL", "JavaScript (ES6+)", "C/C++"],
    },
    {
      category: "Frameworks",
      skills: ["Django", "DRF", "FastAPI", "Flask", "Node.js"],
    },
    {
      category: "AI & Data",
      skills: ["OpenAI API (LLMs)", "Prompt Engineering", "Pandas", "NumPy"],
    },
    {
      category: "Web Scraping",
      skills: ["Playwright", "Scrapy", "Selenium", "BeautifulSoup", "Anti-Bot Bypass"],
    },
    {
      category: "Databases",
      skills: ["PostgreSQL", "MySQL", "Redis (Pub/Sub)", "SQLite"],
    },
    {
      category: "Cloud & DevOps",
      skills: ["AWS (EC2, S3)", "Docker", "Git", "GitHub Actions", "CI/CD", "Postman"],
    },
  ];

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-sky-50 py-20 md:py-32"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-700">
              Orbital toolkit
            </p>
            <h2 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">
              Skills & Expertise
            </h2>
            <p className="mb-16 text-lg text-slate-600">
              A diverse technical toolkit built through hands-on experience and
              continuous learning, now presented with a brighter editorial feel.
            </p>
          </div>

          <div className="grid gap-8">
            <div className="mx-auto w-full max-w-4xl rounded-[2rem] border border-slate-200 bg-white p-8 text-center shadow-[0_18px_45px_rgba(15,23,42,0.08)] md:p-10">
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-700">
                Core strengths
              </p>
              <h3 className="mt-3 text-2xl font-semibold text-slate-900 md:text-3xl">
                Built for AI, backend, and automation work
              </h3>
              <ul className="mt-8 grid gap-4 text-left text-sm leading-relaxed text-slate-600 md:grid-cols-3">
                <li className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  Production APIs with clean architecture, thoughtful validation,
                  and reliable performance.
                </li>
                <li className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  Intelligent automation with OpenAI APIs, scraping pipelines, and
                  data enrichment workflows.
                </li>
                <li className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  Cloud-ready delivery using Docker, GitHub Actions, and
                  deployment-minded builds.
                </li>
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {skillCategories.map((group) => (
                <div
                  key={group.category}
                  className="group min-h-[14rem] rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_18px_45px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:shadow-[0_24px_55px_rgba(59,130,246,0.12)]"
                >
                  <h3 className="mb-4 text-xl font-semibold text-slate-900 transition-colors group-hover:text-cyan-700">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-cyan-100 bg-cyan-50 px-3 py-1 text-sm font-medium text-slate-700 transition-all group-hover:border-cyan-200 group-hover:text-cyan-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
