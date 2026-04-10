export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white py-8 mt-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div>
            <p className="font-bold text-lg mb-2 md:mb-0">Manoj Kumar Nayak</p>
            <p className="text-gray-400">Python Backend Developer</p>
          </div>
          <div className="text-gray-400 text-sm mt-4 md:mt-0">
            <p>© {currentYear} All rights reserved.</p>
            <p className="mt-2">Built with React, TypeScript & Tailwind CSS</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
