"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import React from "react";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { FaUser, FaUserCircle, FaSignOutAlt } from "react-icons/fa";
import { MdDashboard } from "react-icons/md";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const [activeLink, setActiveLink] = useState("");
  const [isScrolling, setIsScrolling] = useState(false);
  const { isLogin, userData, logout, showNavigationButtons } = useAuth();
  const navbarRef = useRef(null);

  const navLinks = [
    { name: "Home", href: "/#home", isSection: true },
    { name: "About", href: "/#about", isSection: true },
    { name: "Recharge", href: "/#recharge", isSection: true },
    { name: "Contact", href: "/#contact", isSection: true },
    ...(isLogin || !showNavigationButtons
      ? []
      : [
          { name: "Login", href: "/login", isSection: false },
          { name: "Signup", href: "/signup", isSection: false, isButton: true },
        ]),
  ];

  // Set active link based on current path
  useEffect(() => {
    // If we're not on the home page, clear any section-based active links
    if (pathname !== "/") {
      // Check if we're on a page that should have an active link
      if (pathname === "/login") {
        setActiveLink("/login");
      } else if (pathname === "/signup") {
        setActiveLink("/signup");
      } else if (pathname === "/dashboard") {
        setActiveLink("/dashboard");
      } else if (pathname === "/profile") {
        setActiveLink("/profile");
      } else {
        // For other pages, don't show any active section indicator
        setActiveLink("");
      }
    } else {
      // Handle section links on home page
      if (typeof window !== "undefined") {
        const hash = window.location.hash;
        if (hash) {
          setActiveLink(`/#${hash.substring(1)}`);
        } else {
          setActiveLink("/#home");
        }
      }
    }
  }, [pathname]);

  // Handle scroll to update active link only on home page
  useEffect(() => {
    if (pathname !== "/") return;

    const handleScroll = () => {
      if (isScrolling) return;

      const scrollPosition = window.scrollY + 100;
      const sections = ["home", "about", "recharge", "contact"];

      for (const section of sections) {
        const element = document.getElementById(section);
        if (!element) continue;

        const sectionTop = element.offsetTop;
        const sectionBottom = sectionTop + element.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          setActiveLink(`/#${section}`);
          window.history.replaceState(null, "", `/#${section}`);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname, isScrolling]);

  const handleSectionClick = (href) => {
    if (pathname !== "/") {
      // If not on home page, navigate to home page first
      router.push(href);
      return;
    }

    setIsScrolling(true);
    const sectionId = href.split("#")[1];
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setActiveLink(href);
      window.history.replaceState(null, "", href);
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

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        closeMenu();
      }
    };

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  const handleLogoutClick = () => {
    logout(true);
    closeMenu();
  };

  // Helper function to check if a link should show active indicator
  const shouldShowActiveIndicator = (linkHref) => {
    // For section links, only show active indicator if we're on the home page
    if (linkHref.includes("#")) {
      return pathname === "/" && activeLink === linkHref;
    }
    // For page links, show active indicator if we're on that page
    return activeLink === linkHref;
  };

  return (
    <header
      className="border-b border-gray-200 bg-white sticky top-0 z-50"
      ref={navbarRef}
    >
      <div className="flex items-center justify-between px-4 py-3 md:px-8 lg:px-16 xl:px-20 md:py-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center"
        >
          <div className="cursor-pointer" onClick={() => handlePageClick("/")}>
            <Image
              alt="Labels Bank logo with black text on white background"
              className="w-10 h-10 md:w-12 md:h-12"
              height={60}
              width={60}
              src="/images/logo.png"
            />
          </div>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 text-sm font-medium relative">
          {navLinks.map((link) => (
            <div key={link.name} className="relative">
              {link.isSection ? (
                <button
                  onClick={() => handleSectionClick(link.href)}
                  className={`relative px-1 py-2  cursor-pointer ${
                    shouldShowActiveIndicator(link.href)
                      ? "text-purple-800"
                      : "text-gray-700 hover:text-purple-800"
                  }`}
                >
                  {link.name}
                  <AnimatePresence>
                    {shouldShowActiveIndicator(link.href) && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute bottom-0 left-0 w-full h-0.5 bg-purple-800"
                        initial={false}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                      />
                    )}
                  </AnimatePresence>
                </button>
              ) : (
                <button
                  onClick={() => handlePageClick(link.href)}
                  className={`relative px-1 py-2  cursor-pointer ${
                    shouldShowActiveIndicator(link.href)
                      ? "text-purple-800"
                      : "text-gray-700 hover:text-purple-500"
                  } ${
                    link.isButton
                      ? "bg-black text-white px-4 py-2 rounded font-semibold hover:bg-gray-900 transition ml-2"
                      : ""
                  }`}
                >
                  {link.name}
                  {!link.isButton && (
                    <AnimatePresence>
                      {shouldShowActiveIndicator(link.href) && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute bottom-0 left-0 w-full h-0.5 bg-purple-800"
                          initial={false}
                          transition={{
                            type: "spring",
                            stiffness: 500,
                            damping: 30,
                          }}
                        />
                      )}
                    </AnimatePresence>
                  )}
                </button>
              )}
            </div>
          ))}

          {/* User Profile Dropdown for Desktop */}
          {isLogin &&
            showNavigationButtons && ( // Add showNavigationButtons condition
              <ProfileDropdown
                isLogin={isLogin}
                userData={userData}
                handleLogoutClick={handleLogoutClick}
              />
            )}
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          {isLogin &&
            showNavigationButtons && ( // Add showNavigationButtons condition
              <ProfileDropdown
                isLogin={isLogin}
                userData={userData}
                handleLogoutClick={handleLogoutClick}
                isMobile={true}
              />
            )}

          {/* Mobile Menu Button */}
          {showNavigationButtons && ( // Only show menu button when navigation is ready
            <motion.button
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle menu"
              className="md:hidden text-black focus:outline-none p-2"
              onClick={toggleMenu}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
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
            </motion.button>
          )}
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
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
                        shouldShowActiveIndicator(link.href)
                          ? "text-purple-800"
                          : "text-gray-700 hover:text-purple-800"
                      }`}
                    >
                      {link.name}
                      <AnimatePresence>
                        {shouldShowActiveIndicator(link.href) && (
                          <motion.div
                            layoutId="activeIndicatorMobile"
                            className="absolute bottom-1 left-2 right-2 h-0.5 bg-purple-800"
                            initial={false}
                            transition={{
                              type: "spring",
                              stiffness: 500,
                              damping: 30,
                            }}
                          />
                        )}
                      </AnimatePresence>
                    </button>
                  ) : (
                    <button
                      onClick={() => handlePageClick(link.href)}
                      className={`relative block py-3 px-2 w-full text-left ${
                        shouldShowActiveIndicator(link.href)
                          ? "text-purple-800"
                          : "text-gray-700 hover:text-purple-800"
                      } ${
                        link.isButton
                          ? "bg-black text-white px-4 py-2 rounded font-semibold hover:bg-gray-900 transition my-2 text-center"
                          : ""
                      }`}
                    >
                      {link.name}
                      {!link.isButton && (
                        <AnimatePresence>
                          {shouldShowActiveIndicator(link.href) && (
                            <motion.div
                              layoutId="activeIndicatorMobile"
                              className="absolute bottom-1 left-2 right-2 h-0.5 bg-purple-800"
                              initial={false}
                              transition={{
                                type: "spring",
                                stiffness: 500,
                                damping: 30,
                              }}
                            />
                          )}
                        </AnimatePresence>
                      )}
                    </button>
                  )}
                </motion.div>
              ))}

              {isLogin && (
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="border-b border-gray-100 last:border-0"
                >
                  <Link
                    href="/dashboard"
                    onClick={() => setIsMenuOpen(false)}
                    className="relative block py-3 px-2 w-full text-left text-gray-700 hover:text-purple-800"
                  >
                    Dashboard
                  </Link>
                </motion.div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

// Profile Dropdown Component
const ProfileDropdown = ({
  isLogin,
  userData,
  handleLogoutClick,
  isMobile = false,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const dropdownRef = useRef(null);
  const router = useRouter();

  const handleProfileNavigation = () => router.push("/profile");
  const handleDashboardNavigation = () => router.push("/dashboard");

  // Handle outside click to close dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsClicked(false);
        setIsHovered(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const shouldShowDropdown = isMobile ? isClicked : isClicked || isHovered;

  if (!isLogin) return null;

  return (
    <div
      ref={dropdownRef}
      className={`${isMobile ? "" : "relative group"}`}
      onMouseEnter={
        !isMobile && !isClicked ? () => setIsHovered(true) : undefined
      }
      onMouseLeave={
        !isMobile && !isClicked ? () => setIsHovered(false) : undefined
      }
    >
      <button
        onClick={() => setIsClicked((prev) => !prev)}
        className={`${
          isMobile
            ? "w-8 h-8"
            : "w-10 h-10 text-lg hover:from-purple-700 hover:to-purple-500 transition-all duration-300"
        } bg-gradient-to-r from-purple-600 to-purple-400 text-white font-bold rounded-full flex items-center justify-center cursor-pointer`}
      >
        {userData?.name ? userData.name.charAt(0).toUpperCase() : <FaUser />}
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {shouldShowDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`${
              isMobile
                ? "fixed right-4 top-16 z-50 w-48 bg-white ring-1 ring-black/5 rounded-md shadow-lg"
                : "absolute right-0 mt-2 w-48 rounded-lg bg-white shadow-xl ring-1 ring-black/5 z-50"
            }`}
          >
            <div className="py-1">
              <div className="px-3 py-2 border-b border-gray-100">
                <p className="text-sm font-medium text-gray-900">
                  {userData?.name || "User"}
                </p>
                <p className="text-sm text-gray-500 truncate">
                  {userData?.email || ""}
                </p>
              </div>

              <button
                onClick={() => {
                  handleDashboardNavigation();
                  setIsClicked(false);
                  setIsHovered(false);
                }}
                className="flex items-center gap-2 w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-600 cursor-pointer"
              >
                <MdDashboard className="hover:text-blue-600" />
                <span>Dashboard</span>
              </button>

              <button
                onClick={() => {
                  handleProfileNavigation();
                  setIsClicked(false);
                  setIsHovered(false);
                }}
                className="flex items-center gap-2 w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-blue-600 cursor-pointer"
              >
                <FaUserCircle className="hover:text-blue-600" />
                <span>My Profile</span>
              </button>

              <button
                onClick={() => {
                  handleLogoutClick();
                  setIsClicked(false);
                  setIsHovered(false);
                }}
                className="flex items-center gap-2 w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-red-600 cursor-pointer"
              >
                <FaSignOutAlt className="hover:text-red-600" />
                <span>
                  Logout (
                  {userData?.name
                    ?.trim()
                    ?.split(" ")[0]
                    ?.charAt(0)
                    ?.toUpperCase() +
                    userData?.name?.trim()?.split(" ")[0]?.slice(1)}
                  )
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;
