import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Skills", href: "#skills" },
    { label: "Soft Skills", href: "#soft-skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-900/10 bg-white/75 shadow-[0_12px_40px_rgba(15,23,42,0.08)] backdrop-blur-2xl">
      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <Link
          to="/"
          className="inline-flex items-center gap-3 text-2xl font-bold tracking-[0.18em] text-slate-900"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-cyan-200 bg-gradient-to-br from-cyan-100 to-blue-100 text-base font-extrabold tracking-[0.08em] text-cyan-800 shadow-[0_12px_28px_rgba(56,189,248,0.16)]">
            MK
          </span>
          <span className="bg-gradient-to-r from-cyan-700 via-blue-700 to-violet-700 bg-clip-text text-transparent">
            MANOJ KUMAR
          </span>
        </Link>

        <nav className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-cyan-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-slate-700"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="md:hidden border-t border-slate-200 bg-white/95">
          <div className="container mx-auto flex flex-col gap-4 px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-cyan-700"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
