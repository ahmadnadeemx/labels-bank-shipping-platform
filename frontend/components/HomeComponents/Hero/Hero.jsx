"use client";

import { motion } from "framer-motion";
import { FaArrowDown, FaShippingFast, FaCheckCircle } from "react-icons/fa";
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
    <main className="relative min-h-screen flex items-center justify-center px-4 md:px-8 py-12 md:py-0 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-purple-50 z-0"></div>
      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
      <div className="absolute top-40 right-20 w-72 h-72 bg-indigo-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto gap-8 md:gap-16">
        <motion.section
          className="flex-1 text-center md:text-left"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          <motion.div
            className="inline-flex items-center bg-indigo-100 text-indigo-800 rounded-full px-4 py-2 mb-6 text-sm font-medium"
            variants={itemVariants}
          >
            <FaShippingFast className="mr-2" /> Simplify Your Shipping Process
          </motion.div>

          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600"
            variants={itemVariants}
          >
            Flat Rate
            <br />
            <span className="text-indigo-600">Shipping Labels</span>
            <br />
            Made Simple
          </motion.h1>

          <motion.p
            className="text-gray-600 mb-8 leading-relaxed text-base md:text-lg max-w-lg mx-auto md:mx-0"
            variants={itemVariants}
          >
            Enjoy consistent and predictable pricing, regardless of package size or destination. 
            Streamline your shipping process and eliminate the guesswork with our premium flat rate service.
          </motion.p>

          <motion.div className="mb-8" variants={itemVariants}>
            <div className="flex flex-col sm:flex-row gap-3 mb-4">
              <div className="flex items-center text-sm text-gray-600">
                <FaCheckCircle className="text-green-500 mr-2" /> No hidden fees
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <FaCheckCircle className="text-green-500 mr-2" /> Nationwide coverage
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <FaCheckCircle className="text-green-500 mr-2" /> Instant delivery
              </div>
            </div>
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
            variants={itemVariants}
          >
            {/* SIGNUP button */}
            <motion.button
              className="relative bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold px-8 h-14 rounded-lg hover:shadow-lg transition-all duration-300 text-lg flex items-center group overflow-hidden"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 10px 25px -5px rgba(99, 102, 241, 0.4)"
              }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">Get Started Free</span>
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-700 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.button>

            {/* Chevron button with bouncing icon */}
            <Link href="#about">
              <motion.button
                aria-label="Learn more"
                className="relative group overflow-hidden border border-indigo-200 text-indigo-600 h-14 w-14 flex items-center justify-center rounded-lg transition duration-300 cursor-pointer bg-white hover:border-indigo-300 hover:shadow-md"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {/* Animated fill on hover */}
                <span className="absolute inset-0 bg-indigo-600 scale-y-0 origin-top transition-transform duration-300 group-hover:scale-y-100 z-0"></span>

                {/* Icon with bounce animation */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: "loop",
                  }}
                  className="z-10"
                >
                  <FaArrowDown className="text-indigo-600 group-hover:text-white text-lg transition-colors duration-300" />
                </motion.div>
              </motion.button>
            </Link>
          </motion.div>
        </motion.section>

        <motion.section
          className="flex-1 max-w-2xl w-full relative"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-400 to-purple-400 rounded-2xl blur-lg opacity-20"></div>
            <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              <Image
                alt="Illustration of a delivery truck with boxes in the back, two people exchanging a package in front of a large smartphone showing a map with a location pin and route"
                className="w-full h-auto object-contain"
                height={600}
                width={800}
                src="/images/hero.webp"
              />
            </div>
          </div>
          
          {/* Floating elements */}
          <motion.div 
            className="absolute -bottom-4 -left-4 bg-white p-3 rounded-lg shadow-md flex items-center space-x-2 border border-gray-100"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
          >
            <div className="bg-green-100 p-2 rounded-full">
              <FaCheckCircle className="text-green-600 text-lg" />
            </div>
            <span className="text-sm font-medium text-gray-700">Save up to 30%</span>
          </motion.div>
          
          <motion.div 
            className="absolute -top-4 -right-4 bg-white p-3 rounded-lg shadow-md flex items-center space-x-2 border border-gray-100"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
          >
            <div className="bg-blue-100 p-2 rounded-full">
              <FaShippingFast className="text-blue-600 text-lg" />
            </div>
            <span className="text-sm font-medium text-gray-700">Fast delivery</span>
          </motion.div>
        </motion.section>
      </div>
    </main>
  );
};

export default Hero;