"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useAuth } from "../context/AuthContext"; // ✅ auth context
import { useRouter } from "next/router"; // ✅ navigation
import toast from "react-hot-toast"; // ✅ notifications

const LoginPage = () => {
  const MotionLink = motion(Link);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login, isLogin } = useAuth();
  const router = useRouter();

  // Redirect if already logged in
  if (isLogin) {
    router.push("/");
  }

  // Toggle password visibility
  const togglePassword = () => setShowPassword((prev) => !prev);

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill in all fields.");
      return;
    }

    setIsLoading(true);
    try {
      await login(email, password);
      // toast.success("Login successful");
    } catch (error) {
      // toast.error("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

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
        onSubmit={handleLogin}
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

        {/* Email */}
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border-b-2 border-gray-300 focus:outline-none focus:border-black mb-5 sm:mb-6 pb-1 text-gray-600 text-sm sm:text-base transition-shadow duration-300"
          placeholder="Email Address"
          required
          type="email"
        />

        {/* Password */}
        <div className="relative mb-5 sm:mb-8">
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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

        {/* Signup link + button */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
          <p className="text-xs sm:text-sm text-gray-700 text-center sm:text-left select-none">
            Don&apos;t have an account?
            <MotionLink
              href="/signup"
              className="bg-black text-white text-xs font-bold px-3 py-2 rounded-full shadow ml-0 sm:ml-2 inline-block transition-transform duration-300"
              whileHover={{
                scale: 1.05,
              }}
            >
              SIGN UP NOW!
            </MotionLink>
          </p>

          <motion.button
            className="bg-black text-white font-bold px-6 py-3 rounded shadow w-full sm:w-auto transition-transform duration-300 flex items-center justify-center"
            type="submit"
            disabled={isLoading}
            whileHover={{
              scale: isLoading ? 1 : 1.05,
              boxShadow: isLoading ? "none" : "0 8px 20px rgba(0,0,0,0.3)",
            }}
          >
            {isLoading ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 
                    0 5.373 0 12h4zm2 
                    5.291A7.962 7.962 0 014 
                    12H0c0 3.042 1.135 
                    5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Logging in...
              </>
            ) : (
              "LOGIN"
            )}
          </motion.button>
        </div>
      </motion.form>
    </div>
  );
};

export default LoginPage;
