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
    <section id="contact" className="py-20 md:py-32 bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
            Let's Connect
          </h2>
          <p className="text-lg text-muted-foreground mb-16">
            I'm always interested in discussing new opportunities, collaborations, or interesting tech challenges. Feel free to reach out!
          </p>

          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <a
                  key={info.label}
                  href={info.href}
                  className="bg-gradient-to-br from-white to-blue-50 rounded-xl p-6 border border-blue-200 hover:shadow-lg hover:border-purple-300 transition-all group"
                >
                  <Icon className="text-primary mb-4 group-hover:scale-110 transition-transform" size={28} />
                  <p className="text-sm text-muted-foreground mb-1">
                    {info.label}
                  </p>
                  <p className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {info.value}
                  </p>
                </a>
              );
            })}
          </div>

          {/* Social Links */}
          <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 rounded-xl p-8 text-center border border-purple-400">
            <h3 className="text-2xl font-bold text-white mb-6">
              Follow My Journey
            </h3>
            <div className="flex justify-center gap-6 flex-wrap">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white bg-opacity-20 backdrop-blur-sm rounded-lg border border-white border-opacity-30 text-white font-semibold hover:bg-opacity-30 hover:shadow-lg transition-all group"
                  >
                    <Icon size={20} className="group-hover:scale-110 transition-transform" />
                    {link.name}
                    <ExternalLink size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* CTA Button */}
          <div className="mt-16 text-center">
            <a
              href="mailto:manojnayak09@zohomail.in"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-bold text-lg hover:shadow-xl hover:scale-105 transition-all"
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
