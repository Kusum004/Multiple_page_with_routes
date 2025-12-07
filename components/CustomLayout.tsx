// ./components/CustomLayout.tsx
import Link from 'next/link';
import React from 'react';
import { Menu, Zap } from 'lucide-react'; // Added Zap icon for visual flair

// NavLink for consistent styling
const NavLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <Link 
    href={href} 
    className="text-white hover:text-yellow-300 p-2 block transition-colors duration-200 font-medium tracking-wide"
  >
    {children}
  </Link>
);

const CustomLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    // Mobile-first structure: min-h-screen ensures the footer is always at the bottom
    // Removed bg-gray-50 from here, the body in layout.tsx will handle the primary background
    <div className="min-h-screen flex flex-col"> 
      
      {/* 🛑 HEADER STYLES (Confirmed) */}
      <header className="bg-indigo-800 shadow-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
          
          {/* Logo/Brand */}
          <Link href="/" className="text-2xl font-extrabold text-white tracking-wider flex items-center space-x-2">
            <Zap size={24} className="text-yellow-300"/> {/* Added a small icon next to the logo */}
            <span>App Logo</span>
          </Link>
          
          {/* Responsive Navigation: Hidden on mobile, shown on md: and up */}
          <nav className="hidden md:flex space-x-6">
            <NavLink href="/">Home</NavLink>
            <NavLink href="/about">About Us</NavLink>
            <NavLink href="/contact">Contact</NavLink>
          </nav>

          {/* Mobile Menu Icon */}
          <button className="text-white p-2 md:hidden hover:text-yellow-300 transition duration-200">
             <Menu size={24} />
          </button>
        </div>
      </header>

      {/* 🛑 MAIN CONTENT AREA IMPROVED */}
      {/* Increased padding-top/bottom (py-8) slightly to separate from header/footer */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        {children}
      </main>

      {/* 🛑 UPDATED FOOTER STYLES */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center text-sm mt-auto shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="tracking-wider">© 2025 Responsive MPA Demo. Built with Next.js & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
};

export default CustomLayout;