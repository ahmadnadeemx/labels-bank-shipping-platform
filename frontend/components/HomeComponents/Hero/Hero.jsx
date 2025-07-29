"use client";

import { motion } from "framer-motion";
import { FaArrowDown, FaChevronDown } from "react-icons/fa";
import React from "react";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <main className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-12 md:py-16 gap-8 md:gap-12 max-w-7xl mx-auto">
      <motion.section
        className="flex-1 text-center md:text-left"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.h1
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6"
          variants={itemVariants}
        >
          GET FLAT RATE
          <br />
          SHIPPING
          <br />
          LABELS
        </motion.h1>

        <motion.p
          className="text-gray-500 mb-8 leading-relaxed text-base md:text-lg lg:text-xl max-w-lg mx-auto md:mx-0"
          variants={itemVariants}
        >
          Simplify shipping with our flat rate shipping labels. Enjoy consistent
          and predictable pricing, regardless of package size or destination.
          Streamline your shipping process and eliminate the guesswork.
        </motion.p>

        <motion.div
          className="flex items-center justify-center md:justify-start gap-4"
          variants={itemVariants}
        >
          {/* SIGNUP button */}
          <motion.button
            className="bg-black text-white font-bold px-6 h-12 rounded-md hover:bg-gray-900 transition text-lg flex items-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            SIGNUP
          </motion.button>

          {/* Chevron button with bouncing icon */}
          <Link href="#about">
            <motion.button
              aria-label="Dropdown"
              className="relative group overflow-hidden border border-black text-black h-12 w-12 flex items-center justify-center rounded-md transition duration-300 cursor-pointer"
            >
              {/* Animated purple fill on hover */}
              <span className="absolute inset-0 bg-black scale-y-0 origin-top transition-transform duration-300 group-hover:scale-y-100 z-0 p-0 m-0 rounded-none group-hover:border-black"></span>

              {/* Icon with bounce animation */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  repeatType: "loop",
                }}
                whileHover={{
                  y: [0, -8, 0],
                  transition: {
                    duration: 0.5,
                    repeatType: "loop",
                  },
                }}
                className="z-10"
              >
                <FaArrowDown className="text-black group-hover:text-white text-xl transition-colors duration-300" />
              </motion.div>
            </motion.button>
          </Link>
        </motion.div>
      </motion.section>

      <motion.section
        className="flex-1 max-w-2xl w-full"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <Image
          alt="Illustration of a delivery truck with boxes in the back, two people exchanging a package in front of a large smartphone showing a map with a location pin and route"
          className="w-full h-auto object-contain"
          height={600}
          width={800}
          src="/images/hero.webp"
        />
      </motion.section>
    </main>
  );
};

export default Hero;
