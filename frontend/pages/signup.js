"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaEye,
  FaEyeSlash,
  FaPhone,
  FaUser,
  FaEnvelope,
  FaLock,
  FaVenus,
  FaMars,
  FaNeuter,
} from "react-icons/fa";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const Signup = () => {
  const MotionLink = motion(Link);
  const router = useRouter();
  const { signup, isLogin } = useAuth();

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    contactNo: "",
    gender: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  // 👁️ Password visibility states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  if (isLogin) {
    router.push("/dashboard");
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    // Check if password and confirm password match
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters long!");
      return;
    }

    // Check if all required fields are filled
    if (
      !formData.name ||
      !formData.email ||
      !formData.contactNo ||
      !formData.gender
    ) {
      toast.error("Please fill all required fields!");
      return;
    }

    setIsLoading(true);
    try {
      await signup(formData);
    } catch (error) {
      console.error("Signup failed:", error);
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
        onSubmit={handleSignup}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="w-full max-w-xl bg-white rounded-2xl shadow-lg p-6 sm:p-8"
        autoComplete="off"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-900">
            Create Your Account ✨
          </h2>
          <p className="text-gray-500 text-sm sm:text-base mt-1">
            Join us today
          </p>
        </div>

        {/* Full Name */}
        <div className="mb-5">
          <input
            className="w-full border rounded-lg px-4 py-3 text-gray-700 text-sm sm:text-base focus:ring-2 focus:ring-black focus:outline-none transition duration-300"
            placeholder="Full Name"
            required
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>

        {/* Email */}
        <div className="mb-5">
          <input
            className="w-full border rounded-lg px-4 py-3 text-gray-700 text-sm sm:text-base focus:ring-2 focus:ring-black focus:outline-none transition duration-300"
            placeholder="Email Address"
            required
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        {/* Contact Number */}
        <div className="mb-5">
          <input
            className="w-full border rounded-lg px-4 py-3 text-gray-700 text-sm sm:text-base focus:ring-2 focus:ring-black focus:outline-none transition duration-300"
            placeholder="Contact Number"
            required
            type="tel"
            name="contactNo"
            value={formData.contactNo}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "").slice(0, 15);
              setFormData((prev) => ({ ...prev, contactNo: value }));
            }}
            pattern="[0-9]{10,15}"
            title="Please enter a valid phone number (10-15 digits)"
          />
        </div>

        {/* Gender */}
        <div className="mb-5">
          <select
            className="w-full border rounded-lg px-4 py-3 text-gray-700 text-sm sm:text-base focus:ring-2 focus:ring-black focus:outline-none transition duration-300 bg-white"
            required
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >
            <option value="" disabled>
              Select Gender
            </option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Password */}
        <div className="relative mb-5">
          <input
            className="w-full border rounded-lg px-4 py-3 text-gray-700 text-sm sm:text-base pr-10 focus:ring-2 focus:ring-black focus:outline-none transition duration-300"
            placeholder="Password"
            required
            type={showPassword ? "text" : "password"}
            name="password"
            value={formData.password}
            onChange={handleChange}
            minLength={6}
          />
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-400 hover:text-black transition duration-200"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        {/* Confirm Password */}
        <div className="relative mb-6">
          <input
            className="w-full border rounded-lg px-4 py-3 text-gray-700 text-sm sm:text-base pr-10 focus:ring-2 focus:ring-black focus:outline-none transition duration-300"
            placeholder="Confirm Password"
            required
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          <span
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-400 hover:text-black transition duration-200"
          >
            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </div>

        {/* Login + Signup */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs sm:text-sm text-gray-600 text-center sm:text-left">
            Already have an account?{" "}
            <MotionLink
              href="/login"
              className="ml-1 text-black font-medium hover:text-gray-700 hover:underline"
              whileHover={{ scale: 1.05 }}
            >
              Login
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
                Processing...
              </>
            ) : (
              "Sign Up"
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
              "Sign Up"
            )}
          </motion.button>
        </div>
      </motion.form>
    </div>
  );
};

export default Signup;
