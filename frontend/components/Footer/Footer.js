import React from "react";
import { motion } from "framer-motion";
import {
  FaFacebook,
  FaTwitter,
  FaDiscord,
  FaGithub,
  FaDribbble,
} from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";

function Footer() {
  const { isLogin } = useAuth();

  const navLinks = isLogin
    ? [
        { name: "Home", href: "/#home" },
        { name: "About", href: "/#about" },
        { name: "Recharge", href: "/#recharge" },
        { name: "Contact", href: "/#contact" },
        { name: "Dashboard", href: "/dashboard" },
        { name: "Profile", href: "/profile" },
      ]
    : [
        { name: "Home", href: "/#home" },
        { name: "About", href: "/#about" },
        { name: "Recharge", href: "/#recharge" },
        { name: "Contact", href: "/#contact" },
        { name: "Login", href: "/login" },
        { name: "Signup", href: "/signup" },
      ];

  const socialLinks = [
    { icon: <FaFacebook size={20} />, href: "#" },
    { icon: <FaTwitter size={20} />, href: "#" },
    { icon: <FaDiscord size={20} />, href: "#" },
    { icon: <FaGithub size={20} />, href: "#" },
    { icon: <FaDribbble size={20} />, href: "#" },
  ];

  return (
    <div>
      <footer className="bg-black text-white">
        <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
          <div className="md:flex md:justify-between">
            <div className="mb-6 md:mb-0">
              <Link href="/#home" className="flex items-center group">
                <Image
                  src="/images/logo.png"
                  className="h-10 me-3"
                  alt="Labels Bank Logo"
                  height={60}
                  width={60}
                />
                <span className="self-center text-2xl font-semibold whitespace-nowrap relative">
                  <span className="relative group-hover:text-purple-500">
                    Labels Bank
                    <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
              <div>
                <h2 className="mb-6 text-sm font-semibold uppercase text-purple-500">
                  Navigation
                </h2>
                <ul className="font-medium space-y-2">
                  {navLinks.slice(0, 3).map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="relative group">
                        <div className="flex items-center">
                          <span className="w-2 h-2 rounded-full bg-transparent group-hover:bg-purple-500 mr-2 transition-all duration-300"></span>
                          <span className="relative group-hover:text-purple-500">
                            {link.name}
                            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-500 transition-all rounded-full duration-300 group-hover:w-full"></span>
                          </span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="mb-6 text-sm font-semibold uppercase text-purple-500">
                  More
                </h2>
                <ul className="font-medium space-y-2">
                  {navLinks.slice(3).map((link) => (
                    <li key={link.name}>
                      <Link href={link.href} className="relative group">
                        <div className="flex items-center">
                          <span className="w-2 h-2 rounded-full bg-transparent group-hover:bg-purple-500 mr-2 transition-all duration-300"></span>
                          <span className="relative group-hover:text-purple-500">
                            {link.name}
                            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-500 transition-all rounded-full duration-300 group-hover:w-full"></span>
                          </span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="mb-6 text-sm font-semibold uppercase text-purple-500">
                  Follow us
                </h2>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={index}
                      // href={social.href}
                      className="relative group"
                      whileHover={{ scale: 1.1 }}
                    >
                      <span className="text-white group-hover:text-purple-500 transition-colors duration-300">
                        {social.icon}
                      </span>
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <hr className="my-6 border-gray-700 lg:my-8" />

          {/* <div className="sm:flex sm:items-center sm:justify-between">
            <div className="mb-4 md:mb-0 text-lg font-bold group">
              Powered by{" "}
              <a
                href="https://developerahmad.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-500 transition-all duration-300 relative"
              >
                <span className="relative">
                  Developer Ahmad
                  <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
                </span>
              </a>
            </div>
          </div> */}
          <p className="text-center">Powered by Hat Tech Media</p>
        </div>
      </footer>
    </div>
  );
}

export default Footer;
