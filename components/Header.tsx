
import React from 'react';

const Header: React.FC = () => {
  return (
    <nav className="fixed bg-black/80 z-50 border-white/10 border-b top-0 right-0 left-0 backdrop-blur-xl animate-fadeSlideIn">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <a href="#" className="inline-flex items-center gap-2 text-xl font-bold">
              GeoScraper
            </a>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-slate-300 hover:text-white transition">
              Features
            </a>
            <a href="#testimonials" className="text-sm text-slate-300 hover:text-white transition">
              Testimonials
            </a>
            <a href="#pricing" className="text-sm text-slate-300 hover:text-white transition">
              Pricing
            </a>
          </div>
          <div className="flex items-center gap-3">
            <button className="hidden sm:inline-flex text-sm text-slate-300 hover:text-white transition">
              Sign in
            </button>
            <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 transition">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
