import { Award, BookOpen } from "lucide-react";

export function EducationSection() {
  const education = [
    {
      degree: "Bachelor of Technology in Computer Science and Engineering",
      institution: "Biju Patnaik University of Technology, Odisha",
      period: "2020 – 2024",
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
      period: "2018 – 2020",
      percentage: "73%",
      coursework: [
        "Mathematics",
        "Physics",
        "Chemistry",
        "English",
        "Computer Science",
      ],
    },
    {
      degree: "Secondary (Class X)",
      institution: "BSE Odisha",
      period: "2017 – 2018",
      percentage: "76%",
      coursework: [
        "Mathematics",
        "Science",
        "Social Science",
        "English",
        "Regional Language",
      ],
    },
  ];

  return (
    <section id="education" className="py-20 md:py-32 bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Education
          </h2>
          <p className="text-lg text-muted-foreground mb-16">
            Building strong foundations in computer science and continuous technical growth.
          </p>

          <div className="space-y-6">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-white to-purple-50 rounded-xl p-6 border border-indigo-200 hover:shadow-lg hover:border-purple-300 transition-all"
              >
                <div className="flex items-start gap-4">
                  <Award
                    className="text-primary flex-shrink-0 mt-1"
                    size={24}
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground">
                      {edu.degree}
                    </h3>
                    <p className="text-primary font-semibold">
                      {edu.institution}
                    </p>
                    <p className="text-sm text-muted-foreground mb-3">
                      {edu.period} • {edu.gpa || edu.percentage}
                    </p>

                    {edu.coursework && (
                      <div>
                        <p className="text-sm font-medium text-foreground mb-2 flex items-center gap-2">
                          <BookOpen size={16} />
                          {idx === 0 ? "Relevant Coursework" : "Subjects"}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {edu.coursework.map((course) => (
                            <span
                              key={course}
                              className="text-xs px-2 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-primary rounded"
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
