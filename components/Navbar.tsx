'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-black/95 backdrop-blur-sm z-50 shadow-lg border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center gap-0.5">
              <Image src="/logo1.png" alt="REVO Logo" width={80} height={80} className="h-20 w-20" />
              <span className="text-3xl font-rubik-mono text-white">REVO</span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <Link href="#challenges" className="text-gray-300 hover:text-white transition-colors">
                Challenges
              </Link>
              <Link href="#solution" className="text-gray-300 hover:text-white transition-colors">
                Solution
              </Link>
              <Link href="#results" className="text-gray-300 hover:text-white transition-colors">
                Results
              </Link>
              <Link href="#pricing" className="text-gray-300 hover:text-white transition-colors">
                Pricing
              </Link>
              <Link 
                href="#contact" 
                className="bg-white text-black px-6 py-2 rounded-md hover:bg-gray-200 transition-all font-semibold"
              >
                Get Started
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-gray-300"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black border-t border-gray-800">
            <Link href="#challenges" className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-900 rounded-md">
              Challenges
            </Link>
            <Link href="#solution" className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-900 rounded-md">
              Solution
            </Link>
            <Link href="#results" className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-900 rounded-md">
              Results
            </Link>
            <Link href="#pricing" className="block px-3 py-2 text-gray-300 hover:text-white hover:bg-gray-900 rounded-md">
              Pricing
            </Link>
            <Link href="#contact" className="block px-3 py-2 bg-white text-black rounded-md text-center font-semibold">
              Get Started
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
