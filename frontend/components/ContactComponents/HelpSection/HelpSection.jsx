"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FaEnvelope } from "react-icons/fa";

const HelpSection = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 ">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
        {/* Image with floating animation */}
        <motion.div
          className="flex-shrink-0 relative inline-block"
          animate={{
            y: [0, -15, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Image
            src="/images/pricing-support.webp"
            alt="Isometric illustration of a smartphone with help elements"
            width={400}
            height={300}
            className="w-[400px] h-[300px] object-contain"
          />
        </motion.div>

        {/* Text content with fade-in animation */}
        <motion.div
          className="max-w-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
        >
          <h2 className="text-2xl md:text-3xl font-extrabold leading-tight text-black">
            DON'T KNOW WHAT PLAN FITS YOUR NEED ! DON'T HESITATE EMAIL US
          </h2>
          <p className="mt-4 text-gray-600 text-base md:text-lg leading-relaxed">
            Unsure about the ideal plan for your requirements? Feel free to
            reach out to us. Our team is here to assist you in finding the
            perfect fit. Don't hesitate to contact us – we're just a phone email
            away.
          </p>

          {/* Button with glow animation on hover */}
          <motion.button
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 , duration  : 100}}
            whileHover={{
              scale: 1.07,
              boxShadow: "0px 0px 16px rgba(168, 85, 247, 0.6)",
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="mt-6 bg-black text-white font-bold text-sm px-6 py-2.5 rounded-full flex items-center gap-2 cursor-pointer transition-all duration-100 shadow-md hover:shadow-purple-500"
          >
            <FaEnvelope className="text-white text-lg" />
            EMAIL US
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default HelpSection;
