export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 text-white py-8 mt-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div>
            <p className="font-bold text-lg mb-2 md:mb-0 bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">Manoj Kumar Nayak</p>
            <p className="text-blue-200">Python Backend Developer</p>
          </div>
          <div className="text-blue-200 text-sm mt-4 md:mt-0">
            <p>© {currentYear} All rights reserved.</p>
            <p className="mt-2">Built with React, TypeScript & Tailwind CSS</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
