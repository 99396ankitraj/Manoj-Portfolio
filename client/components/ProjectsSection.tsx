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
    <section id="projects" className="py-20 md:py-32 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground mb-16">
            Showcasing production-ready applications that demonstrate full-stack capabilities and technical expertise.
          </p>

          <div className="grid grid-cols-1 gap-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-white to-purple-50 rounded-xl overflow-hidden border border-purple-200 hover:shadow-xl hover:border-blue-300 transition-all"
              >
                <div className="p-8">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-foreground">
                      {project.title}
                    </h3>
                    <p className="text-primary font-semibold">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3">
                      Key Highlights
                    </h4>
                    <ul className="space-y-2">
                      {project.highlights.map((highlight, i) => (
                        <li key={i} className="text-muted-foreground flex items-center gap-2">
                          <span className="w-2 h-2 bg-primary rounded-full"></span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full text-sm font-medium hover:shadow-md transition-shadow"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a
                      href="#"
                      className="inline-flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg transition-shadow"
                    >
                      <ExternalLink size={18} />
                      View Project
                    </a>
                    <a
                      href="https://github.com/manoj8260"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-2 border border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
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
