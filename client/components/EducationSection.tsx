import { Award, BookOpen } from "lucide-react";

export function EducationSection() {
  const education = [
    {
      degree: "Bachelor of Technology in Computer Science and Engineering",
      institution: "Biju Patnaik University of Technology, Odisha",
      period: "2020 - 2024",
      gpa: "7.53 / 10",
      coursework: [
        "Data Structures and Algorithms",
        "Database Management Systems (DBMS)",
        "Operating Systems",
        "Computer Networks",
        "Software Engineering",
        "Object-Oriented Programming (Python)",
      ],
    },
    {
      degree: "Higher Secondary (Class XII)",
      institution: "CHSE Odisha",
      period: "2018 - 2020",
      percentage: "73%",
      coursework: ["Mathematics", "Physics", "Chemistry", "English", "Computer Science"],
    },
    {
      degree: "Secondary (Class X)",
      institution: "BSE Odisha",
      period: "2017 - 2018",
      percentage: "76%",
      coursework: ["Mathematics", "Science", "Social Science", "English", "Regional Language"],
    },
  ];

  return (
    <section
      id="education"
      className="relative overflow-hidden bg-slate-50 py-20 md:py-32"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">
              Education
            </h2>
            <p className="mb-16 text-lg text-slate-600">
              Building strong foundations in computer science and continuous technical growth.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl gap-6">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:shadow-[0_22px_55px_rgba(59,130,246,0.12)] md:p-8"
              >
                <div className="flex items-start gap-4">
                  <Award className="mt-1 flex-shrink-0 text-cyan-600" size={24} />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900">
                      {edu.degree}
                    </h3>
                    <p className="font-semibold text-cyan-700">
                      {edu.institution}
                    </p>
                    <p className="mb-3 text-sm text-slate-500">
                      {edu.period} - {edu.gpa || edu.percentage}
                    </p>

                    {edu.coursework && (
                      <div>
                        <p className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-900">
                          <BookOpen size={16} />
                          {idx === 0 ? "Relevant Coursework" : "Subjects"}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {edu.coursework.map((course) => (
                            <span
                              key={course}
                              className="rounded-full border border-cyan-100 bg-cyan-50 px-2 py-1 text-xs text-slate-700"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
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
