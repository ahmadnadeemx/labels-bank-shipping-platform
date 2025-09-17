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
        onSubmit={handleSignup}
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

        {/* Full Name Field with Icon */}
        <motion.div
          initial={{ y: 5, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.3 }}
          className="relative"
        >
          <input
            className="w-full border-b-2 border-gray-300 focus:outline-none focus:border-black mb-4 sm:mb-5 pb-1 text-gray-600 text-sm sm:text-base transition-all duration-200 pl-8"
            placeholder="Full Name"
            required
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          <span className="absolute left-0 top-1/2 -mt-3 transform -translate-y-1/2 text-gray-500">
            <FaUser className="text-sm" />
          </span>
        </motion.div>

        {/* Email Field with Icon */}
        <motion.div
          initial={{ y: 5, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.3 }}
          className="relative"
        >
          <input
            className="w-full border-b-2 border-gray-300 focus:outline-none focus:border-black mb-4 sm:mb-5 pb-1 text-gray-600 text-sm sm:text-base transition-all duration-200 pl-8"
            placeholder="Email Address"
            required
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          <span className="absolute left-0 top-1/2 -mt-3 transform -translate-y-1/2 text-gray-500">
            <FaEnvelope className="text-sm" />
          </span>
        </motion.div>

        {/* Contact Number Field with Icon */}
        <motion.div
          initial={{ y: 5, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.3 }}
          className="relative"
        >
          <input
            className="w-full border-b-2 border-gray-300 focus:outline-none focus:border-black mb-4 sm:mb-5 pb-1 text-gray-600 text-sm sm:text-base transition-all duration-200 pl-8"
            placeholder="Contact Number"
            required
            type="tel"
            name="contactNo"
            value={formData.contactNo}
            onChange={(e) => {
              // Allow only numbers and limit to 15 characters
              const value = e.target.value.replace(/\D/g, "").slice(0, 15);
              setFormData((prev) => ({ ...prev, contactNo: value }));
            }}
            pattern="[0-9]{10,15}"
            title="Please enter a valid phone number (10-15 digits)"
          />
          <span className="absolute left-0 top-1/2 -mt-3 transform -translate-y-1/2 text-gray-500">
            <FaPhone className="text-sm" />
          </span>
        </motion.div>

        {/* Gender Selection Field */}
        <motion.div
          initial={{ y: 5, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.32, duration: 0.3 }}
          className="relative mb-4 sm:mb-5"
        >
          <div className="flex items-center border-b-2 border-gray-300 focus-within:border-black transition-all duration-200 pb-1">
            <span className="text-gray-500 mr-2">
              {formData.gender === "Male" ? (
                <FaMars className="text-sm" />
              ) : formData.gender === "Female" ? (
                <FaVenus className="text-sm" />
              ) : formData.gender === "Other" ? (
                <FaNeuter className="text-sm" />
              ) : (
                <FaUser className="text-sm" />
              )}
            </span>
            <select
              className="w-full bg-transparent focus:outline-none text-gray-600 text-sm sm:text-base appearance-none py-1"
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
            <span className="text-gray-400 pointer-events-none absolute right-0">
              ▼
            </span>
          </div>
        </motion.div>

        {/* Password Field with Icon and Eye */}
        <motion.div
          initial={{ y: 5, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.3 }}
          className="relative"
        >
          <input
            className="w-full border-b-2 border-gray-300 focus:outline-none focus:border-black mb-4 sm:mb-5 pb-1 text-gray-600 text-sm sm:text-base transition-all duration-200 pl-8 pr-10"
            placeholder="Password"
            required
            type={showPassword ? "text" : "password"}
            name="password"
            value={formData.password}
            onChange={handleChange}
            minLength={6}
          />
          <span className="absolute left-0 top-1/2 -mt-3 transform -translate-y-1/2 text-gray-500">
            <FaLock className="text-sm" />
          </span>
          <span
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-2 top-1/2 -mt-4 transform -translate-y-1/2 text-gray-500 hover:text-black cursor-pointer"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
        </motion.div>

        {/* Confirm Password Field with Icon and Eye */}
        <motion.div
          initial={{ y: 5, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.3 }}
          className="relative"
        >
          <input
            className="w-full border-b-2 border-gray-300 focus:outline-none focus:border-black mb-6 sm:mb-7 pb-1 text-gray-600 text-sm sm:text-base transition-all duration-200 pl-8 pr-10"
            placeholder="Confirm Password"
            required
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          <span className="absolute left-0 top-1/2 -mt-3 transform -translate-y-1/2 text-gray-500">
            <FaLock className="text-sm" />
          </span>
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
          transition={{ delay: 0.45, duration: 0.3 }}
          className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-2"
        >
          <p className="text-xs sm:text-sm text-gray-700 text-center sm:text-left select-none">
            Already have an account?
            <MotionLink
              className="bg-black text-white text-xs font-bold px-3 py-2 rounded-full shadow ml-3 sm:ml-6 inline-block"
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
            className="bg-black text-white font-bold px-6 py-3 rounded shadow w-full sm:w-auto disabled:opacity-70 cursor-pointer"
            type="submit"
            disabled={isLoading}
            whileHover={
              !isLoading
                ? {
                    scale: 1.03,
                    boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
                    transition: { duration: 0.2 },
                  }
                : {}
            }
            whileTap={!isLoading ? { scale: 0.98 } : {}}
          >
            {isLoading ? "Processing..." : "SIGN UP"}
          </motion.button>
        </motion.div>
      </motion.form>
    </div>
  );
};

export default Signup;
