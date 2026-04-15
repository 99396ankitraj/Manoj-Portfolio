import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink } from "lucide-react";

export function ContactSection() {
  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+91-8260910585",
      href: "tel:+918260910585",
    },
    {
      icon: Mail,
      label: "Email",
      value: "manojnayak09@zohomail.in",
      href: "mailto:manojnayak09@zohomail.in",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "India",
      href: "#",
    },
  ];

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/manoj8260",
      icon: Github,
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/manoj-kumar-nayak09",
      icon: Linkedin,
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white py-8 md:py-16"
    >
      <div className="container mx-auto px-4 relative z-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">
              Let&apos;s Connect
            </h2>
            <p className="mb-16 text-lg text-slate-600">
              I&apos;m always interested in discussing new opportunities, collaborations, or interesting tech challenges. Feel free to reach out!
            </p>
          </div>

          <div className="mx-auto mb-16 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <a
                  key={info.label}
                  href={info.href}
                  className="group rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-[0_18px_45px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:shadow-[0_22px_55px_rgba(59,130,246,0.12)]"
                >
                  <Icon className="mb-4 text-cyan-600 transition-transform group-hover:scale-110" size={28} />
                  <p className="mb-1 text-sm text-slate-500">{info.label}</p>
                  <p className="text-lg font-semibold text-slate-900 transition-colors group-hover:text-cyan-700">
                    {info.value}
                  </p>
                </a>
              );
            })}
          </div>

          <div className="mx-auto max-w-5xl rounded-[2rem] border border-slate-200 bg-gradient-to-r from-slate-50 via-white to-cyan-50 p-8 text-center shadow-[0_18px_45px_rgba(15,23,42,0.06)] md:p-10">
            <h3 className="mb-6 text-2xl font-bold text-slate-900">
              Follow My Journey
            </h3>
            <div className="flex flex-wrap justify-center gap-6">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 shadow-sm transition-all hover:border-cyan-300/40 hover:bg-cyan-50 hover:text-cyan-700"
                  >
                    <Icon size={20} className="transition-transform group-hover:scale-110" />
                    {link.name}
                    <ExternalLink size={16} className="opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="mt-16 text-center">
            <a
              href="mailto:manojnayak09@zohomail.in"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-600 to-blue-600 px-10 py-4 text-lg font-bold text-white transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(37,99,235,0.22)]"
            >
              Send me an Email
              <Mail size={22} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
