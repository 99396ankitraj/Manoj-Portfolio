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
    <section id="skills" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Skills & Expertise
          </h2>
          <p className="text-lg text-muted-foreground mb-16">
            A diverse technical toolkit built through hands-on experience and continuous learning.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillCategories.map((group) => (
              <div
                key={group.category}
                className="bg-white rounded-xl p-6 border border-border hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-blue-100 text-primary rounded-full text-sm font-medium"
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
    </section>
  );
}
