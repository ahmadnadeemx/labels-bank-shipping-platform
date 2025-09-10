import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router";

const Header = ({ text, img }) => {
  const hasImage = Boolean(img);

  // Animation variants for staggered children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.1,
      },
    },
  };

  // Animation variants for text
  const textVariants = {
    hidden: {
      opacity: 0,
      y: -20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  // Animation variants for image
  const imageVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 100,
        delay: 0.3,
      },
    },
    hover: {
      scale: 1.05,
      transition: {
        type: "spring",
        damping: 10,
        stiffness: 200,
      },
    },
  };

  return (
    <div>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", damping: 15, stiffness: 100 }}
        className="shadow-md bg-white dark:bg-gray-800 border-b border-gray-300 dark:border-gray-700 min-h-[60px]"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className={`w-full max-w-7xl mx-auto h-full px-4 py-3 flex flex-wrap ${
            hasImage
              ? "justify-between items-center"
              : "justify-center items-center"
          }`}
        >
          <motion.h1
            variants={textVariants}
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 dark:text-white text-center w-full sm:w-auto"
          >
            {text}
          </motion.h1>
          {hasImage && (
            <Link to="https://labelsbank.vercel.app/" target="_main">
              <motion.img
                variants={imageVariants}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                src={img}
                alt="Header"
                className="w-14 sm:w-16 h-auto object-contain mt-2 sm:mt-0 border-2 dark:border-none border-blue-700 "
              />
            </Link>
          )}
        </motion.div>
      </motion.header>
    </div>
  );
};

export default Header;
