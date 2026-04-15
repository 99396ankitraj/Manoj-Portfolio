export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-slate-200 bg-white py-8 text-slate-900">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="mb-2 bg-gradient-to-r from-cyan-700 to-blue-700 bg-clip-text text-lg font-bold text-transparent md:mb-0">
              Manoj Kumar Nayak
            </p>
            <p className="text-slate-600">Python Backend Developer</p>
          </div>
          <div className="text-center text-sm text-slate-500 md:text-right">
            <p>Copyright {currentYear} All rights reserved.</p>
            <p className="mt-2">Built with React, TypeScript, Tailwind CSS, and Vite</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
