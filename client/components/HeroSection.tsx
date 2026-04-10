import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Hi, I'm <span className="text-primary">Manoj Kumar Nayak</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Python Backend Developer specialized in AI automation, scalable API architecture, and high-performance data extraction. Transforming complex problems into elegant, production-ready solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all"
            >
              View My Work
              <ArrowRight size={20} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              Get In Touch
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-6">
            <a
              href="https://github.com/manoj8260"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white rounded-lg text-foreground hover:text-primary hover:shadow-lg transition-all"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com/in/manoj-kumar-nayak09"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white rounded-lg text-foreground hover:text-primary hover:shadow-lg transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:manojnayak09@zohomail.in"
              className="p-3 bg-white rounded-lg text-foreground hover:text-primary hover:shadow-lg transition-all"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
