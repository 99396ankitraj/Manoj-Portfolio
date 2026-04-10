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
    <section id="soft-skills" className="py-20 md:py-32 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Soft Skills & Personal Qualities
          </h2>
          <p className="text-lg text-muted-foreground mb-16">
            Beyond technical expertise, these interpersonal and professional qualities define my approach to work and collaboration.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {softSkills.map((skill, idx) => {
              const Icon = skill.icon;
              return (
                <div
                  key={idx}
                  className="group bg-white rounded-xl p-6 border border-border hover:shadow-xl hover:border-primary transition-all hover:-translate-y-1"
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="p-3 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg group-hover:shadow-lg transition-shadow">
                      <Icon className="text-primary" size={24} />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    {skill.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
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
