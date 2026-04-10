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
    <section id="skills" className="py-20 md:py-32 bg-gradient-to-b from-white to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Skills & Expertise
          </h2>
          <p className="text-lg text-muted-foreground mb-16">
            A diverse technical toolkit built through hands-on experience and continuous learning.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillCategories.map((group) => (
              <div
                key={group.category}
                className="bg-gradient-to-br from-white to-blue-50 rounded-xl p-6 border border-blue-200 hover:shadow-lg hover:border-purple-300 transition-all"
              >
                <h3 className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-medium hover:shadow-md transition-shadow"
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
