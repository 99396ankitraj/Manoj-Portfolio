import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-purple-500 to-indigo-600 py-20 md:py-32 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white opacity-5 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white opacity-5 rounded-full -ml-48 -mb-48 blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Hi, I'm <span className="bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">Manoj Kumar Nayak</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
            Python Backend Developer specialized in AI automation, scalable API architecture, and high-performance data extraction. Transforming complex problems into elegant, production-ready solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-primary rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all"
            >
              View My Work
              <ArrowRight size={20} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-primary transition-colors"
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
              className="p-3 bg-white bg-opacity-20 backdrop-blur-sm rounded-lg text-white hover:bg-opacity-30 hover:shadow-lg transition-all border border-white border-opacity-30"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com/in/manoj-kumar-nayak09"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white bg-opacity-20 backdrop-blur-sm rounded-lg text-white hover:bg-opacity-30 hover:shadow-lg transition-all border border-white border-opacity-30"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:manojnayak09@zohomail.in"
              className="p-3 bg-white bg-opacity-20 backdrop-blur-sm rounded-lg text-white hover:bg-opacity-30 hover:shadow-lg transition-all border border-white border-opacity-30"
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
