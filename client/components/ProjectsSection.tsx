import { ExternalLink, Github } from "lucide-react";

export function ProjectsSection() {
  const projects = [
    {
      title: "ConnectSphere",
      subtitle: "Real-Time Chat Application",
      description:
        "Engineered a high-performance chat platform using FastAPI and WebSockets, achieving sub-millisecond bidirectional communication. Managed data flow using Redis for messaging and Docker for seamless containerization.",
      tech: ["FastAPI", "WebSockets", "Redis", "Docker", "Python"],
      highlights: ["Sub-millisecond communication", "Real-time messaging", "Containerized deployment"],
    },
    {
      title: "EcoPost",
      subtitle: "Social Microblogging Platform",
      description:
        "Architected a comprehensive Django platform with complex CRUD operations and optimized database queries. Boosted query performance by 30% through strategic MySQL indexing and relational schema optimization.",
      tech: ["Django", "MySQL", "React", "REST API", "Python"],
      highlights: ["30% performance improvement", "Complex relational schema", "Optimized indexing"],
    },
  ];

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-slate-50 py-20 md:py-32"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-700">
              Selected work
            </p>
            <h2 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">
              Featured Projects
            </h2>
            <p className="mb-16 text-lg text-slate-600">
              Showcasing production-ready applications that demonstrate full-stack capabilities and technical expertise.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:shadow-[0_22px_55px_rgba(59,130,246,0.12)]"
              >
                <div className="p-8 md:p-10">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-slate-900">
                      {project.title}
                    </h3>
                    <p className="font-semibold text-cyan-700">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="mb-6 leading-relaxed text-slate-600">
                    {project.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="mb-3 font-semibold text-slate-900">
                      Key Highlights
                    </h4>
                    <ul className="space-y-2">
                      {project.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-600">
                          <span className="h-2 w-2 rounded-full bg-cyan-600" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-cyan-100 bg-cyan-50 px-3 py-1 text-sm font-medium text-slate-700 transition-all hover:border-cyan-200 hover:text-cyan-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap justify-center gap-4 md:justify-start">
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 px-6 py-2 font-semibold text-white transition-all hover:scale-105"
                    >
                      <ExternalLink size={18} />
                      View Project
                    </a>
                    <a
                      href="https://github.com/manoj8260"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-6 py-2 font-semibold text-slate-700 transition-colors hover:border-cyan-300/40 hover:bg-cyan-50 hover:text-cyan-700"
                    >
                      <Github size={18} />
                      Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
