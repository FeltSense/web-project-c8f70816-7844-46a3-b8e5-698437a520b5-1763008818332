'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <nav className="relative w-full bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 border-b border-slate-700/50 backdrop-blur-sm">
  {/* Main Navigation Container */}
  <div className="max-w-7xl mx-auto px-6 lg:px-8">
    <div className="flex items-center justify-between h-20">
      
      {/* Logo/Brand */}
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="relative w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all duration-300">
          <div className="absolute inset-1 bg-slate-900 rounded-md flex items-center justify-center">
            <span className="text-xs font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">W</span>
          </div>
        </div>
        <div className="hidden sm:flex flex-col">
          <span className="text-sm font-bold text-slate-100 tracking-tight">Website</span>
          <span className="text-xs text-cyan-400 font-semibold tracking-wider">11/13/2025</span>
        </div>
      </div>

      {/* Desktop Navigation Links */}
      <div className="hidden lg:flex items-center gap-1">
        <Link href="/" className="px-4 py-2 text-sm font-medium text-slate-200 hover:text-cyan-400 transition-colors duration-200 relative group">
          Home
          <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
        </Link>
        <a href="#services" className="px-4 py-2 text-sm font-medium text-slate-200 hover:text-cyan-400 transition-colors duration-200 relative group">
          Services
          <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
        </a>
        <a href="#about" className="px-4 py-2 text-sm font-medium text-slate-200 hover:text-cyan-400 transition-colors duration-200 relative group">
          About
          <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
        </a>
        <a href="#work" className="px-4 py-2 text-sm font-medium text-slate-200 hover:text-cyan-400 transition-colors duration-200 relative group">
          Work
          <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
        </a>
        <a href="#contact" className="px-4 py-2 text-sm font-medium text-slate-200 hover:text-cyan-400 transition-colors duration-200 relative group">
          Contact
          <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
        </a>
      </div>

      {/* CTA Button + Mobile Menu Toggle */}
      <div className="flex items-center gap-4">
        <button className="hidden sm:inline-flex px-6 py-2.5 bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-900 text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300 hover:scale-105 active:scale-95">
          Get Started
        </button>
        
        {/* Mobile Menu Button */}
        <button className="lg:hidden p-2 text-slate-200 hover:text-cyan-400 transition-colors duration-200 relative group">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <span className="absolute top-full right-0 mt-1 w-1.5 h-1.5 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
        </button>
      </div>
    </div>
  </div>

  {/* Subtle Accent Line */}
  <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"></div>

  {/* Floating Dot Accent */}
  <div className="absolute top-1/2 right-8 w-1 h-1 bg-cyan-400 rounded-full opacity-60 animate-pulse"></div>
</nav>
  );
}