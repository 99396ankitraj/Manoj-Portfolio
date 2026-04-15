import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-slate-50 py-20 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.13),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(99,102,241,0.08),transparent_28%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(37,99,235,0.15)_1px,transparent_1.4px)] bg-[size:3rem_3rem] opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid gap-12 lg:grid-cols-[1.15fr,0.85fr] lg:items-center">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-cyan-700">
              Bright portfolio
            </p>
            <h1 className="mb-6 text-5xl font-bold leading-tight text-slate-900 md:text-6xl">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-cyan-700 via-blue-700 to-violet-700 bg-clip-text text-transparent">
                Manoj Kumar Nayak
              </span>
            </h1>
            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-slate-600 md:text-2xl">
              Python Backend Developer specialized in AI automation, scalable API
              architecture, and high-performance data extraction. Transforming
              complex problems into elegant, production-ready solutions.
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 px-8 py-3 font-semibold text-white shadow-[0_0_30px_rgba(37,99,235,0.2)] transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(37,99,235,0.28)]"
              >
                View My Work
                <ArrowRight size={20} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/90 px-8 py-3 font-semibold text-slate-700 shadow-sm backdrop-blur-sm transition-all hover:border-cyan-300/40 hover:bg-cyan-50 hover:text-cyan-700"
              >
                Get In Touch
              </a>
              <a
                href="/RESUME.pdf"
                download="Manoj-Kumar-Nayak-Resume.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan-200 bg-cyan-50 px-8 py-3 font-semibold text-cyan-800 shadow-sm transition-all hover:scale-105 hover:border-cyan-300 hover:bg-cyan-100"
              >
                Download CV
                <Download size={20} />
              </a>
            </div>

            <div className="mt-12 flex gap-4">
              <a
                href="https://github.com/manoj8260"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-slate-200 bg-white p-3 text-slate-700 shadow-sm backdrop-blur-sm transition-all hover:border-cyan-300/30 hover:bg-cyan-50 hover:text-cyan-700"
                aria-label="GitHub"
              >
                <Github size={22} className="transition-transform group-hover:-translate-y-0.5" />
              </a>
              <a
                href="https://linkedin.com/in/manoj-kumar-nayak09"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-slate-200 bg-white p-3 text-slate-700 shadow-sm backdrop-blur-sm transition-all hover:border-cyan-300/30 hover:bg-cyan-50 hover:text-cyan-700"
                aria-label="LinkedIn"
              >
                <Linkedin size={22} className="transition-transform group-hover:-translate-y-0.5" />
              </a>
              <a
                href="mailto:manojnayak09@zohomail.in"
                className="group rounded-2xl border border-slate-200 bg-white p-3 text-slate-700 shadow-sm backdrop-blur-sm transition-all hover:border-cyan-300/30 hover:bg-cyan-50 hover:text-cyan-700"
                aria-label="Email"
              >
                <Mail size={22} className="transition-transform group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-cyan-200/40 via-blue-200/20 to-violet-200/30 blur-2xl" />
            <div className="relative rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_18px_50px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-cyan-700">Portfolio snapshot</p>
                  <p className="mt-2 text-2xl font-semibold text-slate-900">Manoj Kumar Nayak</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Python backend developer focused on AI automation, APIs, and data extraction.
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-cyan-200 bg-gradient-to-br from-cyan-100 to-blue-100 text-sm font-extrabold text-cyan-800 shadow-[0_0_25px_rgba(59,130,246,0.15)]">
                  MK
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ["AI automation", "Production workflows and intelligent enrichment"],
                  ["Backend APIs", "Fast, scalable, and maintainable services"],
                  ["Scraping systems", "Dynamic extraction with anti-bot resilience"],
                  ["Cloud delivery", "Dockerized builds and deployment-ready setups"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-cyan-700">{label}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
