'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import React from 'react';
import Image from 'next/image';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const [activeLink, setActiveLink] = useState('');
  const [isScrolling, setIsScrolling] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/#home', isSection: true },
    { name: 'About', href: '/#about', isSection: true },
    { name: 'Recharge', href: '/#recharge', isSection: true },
    { name: 'Contact', href: '/#contact', isSection: true },
    { name: 'Login', href: '/login', isSection: false },
    { name: 'Signup', href: '/signup', isSection: false, isButton: true },
  ];

  // Set active link based on current path
  useEffect(() => {
    if (pathname === '/login') {
      setActiveLink('/login');
    } else if (pathname === '/signup') {
      setActiveLink('/signup');
    } else {
      // Handle section links on home page
      const hash = window.location.hash;
      if (hash && pathname === '/') {
        setActiveLink(`/#${hash.substring(1)}`);
      } else if (pathname === '/') {
        setActiveLink('/#home');
      }
    }
  }, [pathname]);

  // Handle scroll to update active link only on home page
  useEffect(() => {
    if (pathname !== '/') return;

    const handleScroll = () => {
      if (isScrolling) return;

      const scrollPosition = window.scrollY + 100;
      const sections = ['home', 'about', 'recharge', 'contact'];

      for (const section of sections) {
        const element = document.getElementById(section);
        if (!element) continue;

        const sectionTop = element.offsetTop;
        const sectionBottom = sectionTop + element.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          setActiveLink(`/#${section}`);
          window.history.replaceState(null, '', `/#${section}`);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname, isScrolling]);

  const handleSectionClick = (href) => {
    if (pathname !== '/') {
      // If not on home page, navigate to home page first
      router.push(href);
      return;
    }

    setIsScrolling(true);
    const sectionId = href.split('#')[1];
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      setActiveLink(href);
      window.history.replaceState(null, '', href);
    }
    setTimeout(() => setIsScrolling(false), 1000);
  };

  const handlePageClick = (href) => {
    setActiveLink(href);
    router.push(href);
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 py-3 md:px-8 lg:px-16 xl:px-20 md:py-4">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center"
        >
          <div 
            className="cursor-pointer"
            onClick={() => handlePageClick('/#home')}
          >
            <Image 
              alt="Labels Bank logo with black text on white background" 
              className="w-10 h-10 md:w-12 md:h-12" 
              height={60} 
              width={60}
              src="/images/logo.png" 
            />
          </div>
        </motion.div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          aria-label="Toggle menu" 
          className="md:hidden text-black focus:outline-none p-2" 
          onClick={toggleMenu}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </motion.button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 text-sm font-medium uppercase relative">
          {navLinks.map((link, index) => (
            <React.Fragment key={link.name}>
              {index === 4 && (
                <div className="border-l border-gray-300 h-6"></div>
              )}
              <div className="relative">
                {link.isSection ? (
                  <button
                    onClick={() => handleSectionClick(link.href)}
                    className={`relative px-1 py-2 ${
                      activeLink === link.href ? 'text-purple-800' : 'text-gray-700 hover:text-purple-800'
                    }`}
                  >
                    {link.name}
                    <AnimatePresence>
                      {activeLink === link.href && (
                        <motion.div 
                          layoutId="activeIndicator"
                          className="absolute bottom-0 left-0 w-full h-0.5 bg-purple-800"
                          initial={false}
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        />
                      )}
                    </AnimatePresence>
                  </button>
                ) : (
                  <button
                    onClick={() => handlePageClick(link.href)}
                    className={`relative px-1 py-2 ${
                      activeLink === link.href ? 'text-purple-800' : 'text-gray-700 hover:text-purple-800'
                    } ${
                      link.isButton ? 'bg-black text-white px-4 py-2 rounded font-semibold hover:bg-gray-900 transition ml-2' : ''
                    }`}
                  >
                    {link.name}
                    {!link.isButton && (
                      <AnimatePresence>
                        {activeLink === link.href && (
                          <motion.div 
                            layoutId="activeIndicator"
                            className="absolute bottom-0 left-0 w-full h-0.5 bg-purple-800"
                            initial={false}
                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                          />
                        )}
                      </AnimatePresence>
                    )}
                  </button>
                )}
              </div>
            </React.Fragment>
          ))}
        </nav>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white overflow-hidden shadow-lg"
          >
            <nav className="flex flex-col space-y-2 px-4 py-3 text-sm font-medium uppercase">
              {navLinks.map((link) => (
                <motion.div
                  key={link.name}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="border-b border-gray-100 last:border-0"
                >
                  {link.isSection ? (
                    <button
                      onClick={() => {
                        handleSectionClick(link.href);
                        setIsMenuOpen(false);
                      }}
                      className={`relative block py-3 px-2 w-full text-left ${
                        activeLink === link.href ? 'text-purple-800' : 'text-gray-700 hover:text-purple-800'
                      }`}
                    >
                      {link.name}
                      <AnimatePresence>
                        {activeLink === link.href && (
                          <motion.div 
                            layoutId="activeIndicatorMobile"
                            className="absolute bottom-1 left-2 right-2 h-0.5 bg-purple-800"
                            initial={false}
                            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                          />
                        )}
                      </AnimatePresence>
                    </button>
                  ) : (
                    <button
                      onClick={() => handlePageClick(link.href)}
                      className={`relative block py-3 px-2 w-full text-left ${
                        activeLink === link.href ? 'text-purple-800' : 'text-gray-700 hover:text-purple-800'
                      } ${
                        link.isButton ? 'bg-black text-white px-4 py-2 rounded font-semibold hover:bg-gray-900 transition my-2 text-center' : ''
                      }`}
                    >
                      {link.name}
                      {!link.isButton && (
                        <AnimatePresence>
                          {activeLink === link.href && (
                            <motion.div 
                              layoutId="activeIndicatorMobile"
                              className="absolute bottom-1 left-2 right-2 h-0.5 bg-purple-800"
                              initial={false}
                              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                            />
                          )}
                        </AnimatePresence>
                      )}
                    </button>
                  )}
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;