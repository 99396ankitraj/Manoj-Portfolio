import { Heart, Users, Lightbulb, Target, Zap, BookMarked } from "lucide-react";

export function SoftSkillsSection() {
  const softSkills = [
    {
      icon: Users,
      title: "Communication",
      description: "Clear and effective communication with team members and stakeholders",
    },
    {
      icon: Target,
      title: "Problem Solving",
      description: "Analytical approach to breaking down complex challenges into manageable solutions",
    },
    {
      icon: Lightbulb,
      title: "Creative Thinking",
      description: "Innovative approaches to technical challenges and system design",
    },
    {
      icon: Zap,
      title: "Adaptability",
      description: "Quick learner who thrives in fast-paced, evolving technical environments",
    },
    {
      icon: BookMarked,
      title: "Continuous Learning",
      description: "Passionate about staying updated with latest technologies and best practices",
    },
    {
      icon: Heart,
      title: "Team Collaboration",
      description: "Strong ability to work cross-functionally and contribute to team success",
    },
  ];

  return (
    <section
      id="soft-skills"
      className="relative overflow-hidden bg-white py-20 md:py-32"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-700">
              Human edge
            </p>
            <h2 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">
              Soft Skills & Personal Qualities
            </h2>
            <p className="mb-16 text-lg text-slate-600">
              Beyond technical expertise, these interpersonal and professional qualities define my approach to work and collaboration.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {softSkills.map((skill, idx) => {
              const Icon = skill.icon;
              return (
                <div
                  key={idx}
                  className="group min-h-[14rem] rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-[0_18px_45px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:shadow-[0_22px_55px_rgba(59,130,246,0.12)]"
                >
                  <div className="mb-4 flex items-start gap-4">
                    <div className="rounded-2xl border border-cyan-200 bg-cyan-50 p-3 transition-shadow group-hover:shadow-[0_0_24px_rgba(59,130,246,0.18)]">
                      <Icon className="text-cyan-700" size={24} />
                    </div>
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-slate-900">
                    {skill.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {skill.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
