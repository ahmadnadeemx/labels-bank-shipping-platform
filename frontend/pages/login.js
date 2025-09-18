"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/router";
import toast from "react-hot-toast";

const LoginPage = () => {
  const MotionLink = motion(Link);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login, isLogin } = useAuth();
  const router = useRouter();

  if (isLogin) router.push("/dashboard");

  const togglePassword = () => setShowPassword((prev) => !prev);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in all fields.");
      return;
    }
    setIsLoading(true);
    try {
      await login(email, password);
    } catch (error) {
      toast.error("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-200 min-h-screen flex flex-col justify-center items-center px-4 sm:px-6">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <Image
          src="/images/logo.png"
          alt="LABELS BANK logo"
          width={90}
          height={90}
          className="mb-8"
        />
      </motion.div>

      {/* Card */}
      <motion.form
        onSubmit={handleLogin}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-6 sm:p-8"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
            Welcome Back 👋
          </h2>
          <p className="text-gray-500 text-sm sm:text-base mt-1">
            Log in to your account
          </p>
        </div>

        {/* Email */}
        <div className="mb-6">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 text-gray-700 text-sm sm:text-base focus:ring-2 focus:ring-black focus:outline-none transition duration-300"
            placeholder="Email Address"
            required
            type="email"
          />
        </div>

        {/* Password */}
        <div className="relative mb-6">
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 text-gray-700 text-sm sm:text-base pr-10 focus:ring-2 focus:ring-black focus:outline-none transition duration-300"
            placeholder="Password"
            required
            type={showPassword ? "text" : "password"}
          />
          <span
            onClick={togglePassword}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-400 hover:text-black transition duration-200"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        {/* Signup + Login */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs sm:text-sm text-gray-600 text-center sm:text-left">
            Don’t have an account?{" "}
            <MotionLink
              href="/signup"
              className="ml-1 text-black font-medium hover:text-gray-700 hover:underline"
              whileHover={{ scale: 1.05 }}
            >
              Sign Up
            </MotionLink>
          </p>

          {/* Mobile */}
          <motion.button
            className={`sm:hidden font-semibold px-6 py-3 rounded-lg shadow-md w-full sm:w-auto transition duration-300 flex items-center justify-center 
    ${
      isLoading
        ? "bg-gray-600 text-white cursor-not-allowed"
        : "bg-black text-white hover:bg-gray-800 cursor-pointer"
    }`}
            type="submit"
            disabled={isLoading}
            whileHover={{
              scale: isLoading ? 1 : 1.05,
              boxShadow: isLoading ? "none" : "0px 6px 20px rgba(0,0,0,0.25)",
            }}
          >
            {isLoading ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-2 h-5 w-5 text-white"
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
                    d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4zm2 
             5.3A8 8 0 014 12H0c0 3 1.1 5.8 3 7.9l3-2.6z"
                  ></path>
                </svg>
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </motion.button>

          {/* Desktop */}
          <motion.button
            className={`hidden sm:flex font-semibold px-6 py-3 rounded-lg shadow-md w-full sm:w-auto transition duration-300 items-center justify-center 
    ${
      isLoading
        ? "bg-gray-600 text-white cursor-not-allowed"
        : "bg-black text-white hover:bg-gray-800 cursor-pointer"
    }`}
            type="submit"
            disabled={isLoading}
            whileHover={{
              scale: isLoading ? 1 : 1.05,
              boxShadow: isLoading ? "none" : "0px 6px 20px rgba(0,0,0,0.25)",
            }}
          >
            {isLoading ? (
              <svg
                className="animate-spin h-5 w-5 text-white"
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
                  d="M4 12a8 8 0 018-8V0C5.4 0 0 5.4 0 12h4zm2 
           5.3A8 8 0 014 12H0c0 3 1.1 5.8 3 7.9l3-2.6z"
                ></path>
              </svg>
            ) : (
              "Login"
            )}
          </motion.button>
        </div>
      </motion.form>
    </div>
  );
};

export default LoginPage;
