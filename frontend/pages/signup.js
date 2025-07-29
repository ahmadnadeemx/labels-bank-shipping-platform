"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Signup = () => {
  const MotionLink = motion(Link);

  // 👁️ Password visibility states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="bg-white flex flex-col items-center min-h-screen pt-10 px-4 sm:pt-16 sm:px-6 md:pt-20 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 10,
          duration: 0.5,
        }}
      >
        <Image
          src="/images/logo.png"
          alt="LABELS BANK logo"
          width={80}
          height={80}
          className="mb-8 sm:mb-10"
        />
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md sm:max-w-lg md:max-w-3xl bg-white rounded-lg shadow-md p-4 sm:p-6 md:p-8"
        autoComplete="off"
      >
        <motion.div
          initial={{ y: -5, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.3 }}
          className="bg-black text-white p-4 sm:p-5 rounded-md shadow-lg mb-5 sm:mb-6"
        >
          <h2 className="text-base sm:text-lg font-normal select-none">
            Create Your Account
          </h2>
          <p className="text-xs sm:text-sm font-light mt-1 select-none">
            Join us today
          </p>
        </motion.div>

        <motion.div
          initial={{ y: 5, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.3 }}
        >
          <input
            className="w-full border-b-2 border-gray-300 focus:outline-none focus:border-black mb-4 sm:mb-5 pb-1 text-gray-600 text-sm sm:text-base transition-all duration-200"
            placeholder="Full Name"
            required
            type="text"
          />
        </motion.div>

        <motion.div
          initial={{ y: 5, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.3 }}
        >
          <input
            className="w-full border-b-2 border-gray-300 focus:outline-none focus:border-black mb-4 sm:mb-5 pb-1 text-gray-600 text-sm sm:text-base transition-all duration-200"
            placeholder="Email Address"
            required
            type="email"
          />
        </motion.div>

        {/* Password Field with Eye */}
        <motion.div
          initial={{ y: 5, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.3 }}
          className="relative"
        >
          <input
            className="w-full border-b-2 border-gray-300 focus:outline-none focus:border-black mb-4 sm:mb-5 pb-1 text-gray-600 text-sm sm:text-base transition-all duration-200 pr-10"
            placeholder="Password"
            required
            type={showPassword ? "text" : "password"}
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 top-1/2 -mt-4 transform -translate-y-1/2 text-gray-500 hover:text-black cursor-pointer"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </motion.div>

        {/* Confirm Password Field with Eye */}
        <motion.div
          initial={{ y: 5, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.3 }}
          className="relative"
        >
          <input
            className="w-full border-b-2 border-gray-300 focus:outline-none focus:border-black mb-6 sm:mb-7 pb-1 text-gray-600 text-sm sm:text-base transition-all duration-200 pr-10"
            placeholder="Confirm Password"
            required
            type={showConfirmPassword ? "text" : "password"}
          />
          <span
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-black cursor-pointer -mt-4"
          >
            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </motion.div>

        {/* Bottom Area */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.3 }}
          className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0"
        >
          <p className="text-xs sm:text-sm text-gray-700 text-center sm:text-left select-none">
            Already have an account?
            <MotionLink
              className="bg-black text-white text-xs font-bold px-3 py-2 rounded-full shadow ml-0 sm:ml-2 inline-block"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                transition: { duration: 0.2 },
              }}
              href="/login"
            >
              LOGIN NOW!
            </MotionLink>
          </p>

          <motion.button
            className="bg-black text-white font-bold px-6 py-3 rounded shadow w-full sm:w-auto"
            type="submit"
            whileHover={{
              scale: 1.03,
              boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
              transition: { duration: 0.2 },
            }}
            whileTap={{ scale: 0.98 }}
          >
            SIGN UP
          </motion.button>
        </motion.div>
      </motion.form>
    </div>
  );
};

export default Signup;
