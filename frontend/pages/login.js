"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const LoginPage = () => {
  const MotionLink = motion(Link);
  const [showPassword, setShowPassword] = useState(false);

  const togglePassword = () => setShowPassword(prev => !prev);

  return (
    <div className="bg-white flex flex-col items-center min-h-screen pt-10 px-4 sm:pt-16 sm:px-6 md:pt-20 md:px-8">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Image
          src="/images/logo.png"
          alt="LABELS BANK logo"
          width={80}
          height={80}
          className="mb-8 sm:mb-10"
        />
      </motion.div>

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="w-full max-w-md sm:max-w-lg md:max-w-3xl bg-white rounded-lg shadow-md p-4 sm:p-6 md:p-8"
        autoComplete="off"
      >
        <div className="bg-black text-white p-4 sm:p-5 rounded-md shadow-lg mb-5 sm:mb-6">
          <h2 className="text-base sm:text-lg font-normal select-none">
            Welcome Back
          </h2>
          <p className="text-xs sm:text-sm font-light mt-1 select-none">
            Log In to your Account
          </p>
        </div>

        <input
          className="w-full border-b-2 border-gray-300 focus:outline-none focus:border-black mb-5 sm:mb-6 pb-1 text-gray-600 text-sm sm:text-base transition-shadow duration-300"
          placeholder="Email Address"
          required
          type="email"
        />

        {/* Password with eye toggle */}
        <div className="relative mb-2 sm:mb-3">
          <input
            className="w-full border-b-2 border-gray-300 focus:outline-none focus:border-black pb-1 text-gray-600 text-sm sm:text-base transition-shadow duration-300 pr-10"
            placeholder="Password"
            required
            type={showPassword ? "text" : "password"}
          />
          <span
            onClick={togglePassword}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500 hover:text-black px-2"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        {/* Forgot password */}
        <div className="flex justify-end mb-4 sm:mb-6">
          <motion.a
            className="text-black text-xs sm:text-sm relative inline-block cursor-pointer"
            whileHover={{ scale: 1.02 }}
          >
            <span className="underline-animate">Forgot Password?</span>
            <style jsx>{`
              .underline-animate::after {
                content: "";
                position: absolute;
                width: 0;
                height: 2px;
                bottom: -2px;
                left: 0;
                background-color: currentColor;
                transition: width 0.3s ease;
              }
              .underline-animate:hover::after {
                width: 100%;
              }
            `}</style>
          </motion.a>
        </div>

        {/* Signup link + button */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
          <p className="text-xs sm:text-sm text-gray-700 text-center sm:text-left select-none">
            Don&apos;t have an account?
            <MotionLink
              href="/signup"
              className="bg-black  text-white text-xs font-bold px-3 py-2 rounded-full shadow ml-0 sm:ml-2 inline-block transition-transform duration-300"
              whileHover={{
                scale: 1.05,
              }}
            >
              SIGN UP NOW!
            </MotionLink>
          </p>

          <motion.button
            className="bg-black text-white font-bold px-6 py-3 rounded shadow w-full sm:w-auto transition-transform duration-300"
            type="submit"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
            }}
          >
            LOGIN
          </motion.button>
        </div>
      </motion.form>
    </div>
  );
};

export default LoginPage;
