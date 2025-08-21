// components/Navbar.js
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest('.navbar-content')) {
        setIsOpen(false);
      }
    };

    // Handle scroll effect
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isOpen]);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-gray-100 shadow-md'}`}>
      <div className="container mx-auto">
        <div className="flex justify-between items-center py-4 px-4 navbar-content">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer hover:scale-105 transition-transform duration-200">
              <Image
                src="/logo.png"
                alt="Store Logo"
                width={40}
                height={40}
                className="rounded-full shadow-md"
              />
              <span className="text-xl font-bold text-gray-800">
                My Store
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links - Centered */}
          <ul className="hidden md:flex space-x-12">
            <li>
              <Link href="/">
                <span className="text-teal-600 font-semibold border-b-2 border-teal-600 pb-1 cursor-pointer">
                  Home
                </span>
              </Link>
            </li>
            <li>
              <Link href="/shop">
                <span className="text-gray-700 hover:text-teal-600 font-semibold pb-1 cursor-pointer transition-colors duration-200 hover:border-b-2 hover:border-teal-600">
                  Shop
                </span>
              </Link>
            </li>
            <li>
              <Link href="/blog">
                <span className="text-gray-700 hover:text-teal-600 font-semibold pb-1 cursor-pointer transition-colors duration-200 hover:border-b-2 hover:border-teal-600">
                  Blog
                </span>
              </Link>
            </li>
            <li>
              <Link href="/about">
                <span className="text-gray-700 hover:text-teal-600 font-semibold pb-1 cursor-pointer transition-colors duration-200 hover:border-b-2 hover:border-teal-600">
                  About
                </span>
              </Link>
            </li>
            <li>
              <Link href="/contact">
                <span className="text-gray-700 hover:text-teal-600 font-semibold pb-1 cursor-pointer transition-colors duration-200 hover:border-b-2 hover:border-teal-600">
                  Contact
                </span>
              </Link>
            </li>
          </ul>

          {/* Desktop Auth buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Link href="/login">
              <span className="text-gray-600 hover:text-teal-600 font-medium cursor-pointer transition-colors duration-200">
                Login
              </span>
            </Link>
            <Link href="/signup">
              <span className="bg-teal-600 hover:bg-teal-700 text-white font-medium py-2 px-4 rounded cursor-pointer transition-colors duration-200">
                Sign Up
              </span>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-teal-600 focus:outline-none"
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="px-4 pt-2 pb-6 bg-white shadow-lg">
            <ul className="flex flex-col space-y-4">
              <li>
                <Link href="/" onClick={() => setIsOpen(false)}>
                  <span className="text-teal-600 font-semibold border-b-2 border-teal-600 pb-1 cursor-pointer block py-2">
                    Home
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/shop" onClick={() => setIsOpen(false)}>
                  <span className="text-gray-700 hover:text-teal-600 font-semibold pb-1 cursor-pointer transition-colors duration-200 hover:border-b-2 hover:border-teal-600 block py-2">
                    Shop
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/blog" onClick={() => setIsOpen(false)}>
                  <span className="text-gray-700 hover:text-teal-600 font-semibold pb-1 cursor-pointer transition-colors duration-200 hover:border-b-2 hover:border-teal-600 block py-2">
                    Blog
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/about" onClick={() => setIsOpen(false)}>
                  <span className="text-gray-700 hover:text-teal-600 font-semibold pb-1 cursor-pointer transition-colors duration-200 hover:border-b-2 hover:border-teal-600 block py-2">
                    About
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/contact" onClick={() => setIsOpen(false)}>
                  <span className="text-gray-700 hover:text-teal-600 font-semibold pb-1 cursor-pointer transition-colors duration-200 hover:border-b-2 hover:border-teal-600 block py-2">
                    Contact
                  </span>
                </Link>
              </li>
            </ul>
            <div className="mt-6 flex flex-col space-y-4 border-t pt-4">
              <Link href="/login" onClick={() => setIsOpen(false)}>
                <span className="text-gray-600 hover:text-teal-600 font-medium cursor-pointer transition-colors duration-200 block text-center py-2">
                  Login
                </span>
              </Link>
              <Link href="/signup" onClick={() => setIsOpen(false)}>
                <span className="bg-teal-600 hover:bg-teal-700 text-white font-medium py-2 px-4 rounded cursor-pointer transition-colors duration-200 block text-center">
                  Sign Up
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;