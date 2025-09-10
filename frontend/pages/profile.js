import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { motion } from "framer-motion";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiLogOut,
  FiEdit,
  FiSettings,
  FiHome,
  FiBarChart2,
} from "react-icons/fi";
import Link from "next/link";

const Profile = () => {
  const { userData, logout } = useAuth();

  if (!userData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 10 },
    },
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 py-8">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-4xl"
      >
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Profile Header with gradient */}
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4 md:p-6 lg:p-8 text-center relative overflow-hidden"
          >
            {/* Subtle background elements */}
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                rotate: { duration: 25, repeat: Infinity, ease: "linear" },
              }}
              className="absolute -top-16 -right-16 md:-top-20 md:-right-20 lg:-top-24 lg:-right-24 w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 bg-white/5 rounded-full"
            />
            <motion.div
              animate={{
                rotate: -360,
              }}
              transition={{
                rotate: { duration: 30, repeat: Infinity, ease: "linear" },
              }}
              className="absolute -bottom-12 -left-12 md:-bottom-16 md:-left-16 lg:-bottom-20 lg:-left-20 w-28 h-28 md:w-32 md:h-32 lg:w-40 lg:h-40 bg-white/5 rounded-full"
            />

            <motion.div
              whileHover={{ scale: 1.03 }}
              className="relative z-10 w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 bg-white rounded-full mx-auto mb-3 md:mb-4 lg:mb-5 shadow-lg flex items-center justify-center overflow-hidden border-4 border-white"
            >
              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 w-full h-full flex items-center justify-center text-white text-2xl md:text-3xl lg:text-4xl font-semibold">
                {userData?.name ? (
                  userData?.name.charAt(0).toUpperCase()
                ) : (
                  <FiUser className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12" />
                )}
              </div>
            </motion.div>

            <motion.h1
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-1 md:mb-2"
            >
              {userData.name}
            </motion.h1>
            <motion.p
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-purple-100 font-medium mb-2 md:mb-3 text-sm md:text-base"
            >
              {userData.email}
            </motion.p>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: "spring" }}
              className={`inline-flex items-center px-3 py-1 md:px-4 md:py-1 rounded-full text-xs md:text-sm font-semibold ${
                userData.isVerified
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              <FiCheckCircle className="mr-1 w-3 h-3 md:w-4 md:h-4" />
              {userData.isVerified ? "Verified" : "Not Verified"}
            </motion.div>
          </motion.div>

          {/* Profile Details */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <InfoCard
              icon={<FiUser className="text-purple-600" />}
              label="Full Name"
              value={userData.name}
              variants={itemVariants}
            />
            <InfoCard
              icon={<FiMail className="text-purple-600" />}
              label="Email Address"
              value={userData.email}
              variants={itemVariants}
            />
            <InfoCard
              icon={<FiPhone className="text-purple-600" />}
              label="Contact Number"
              value={userData.contactNo || "Not provided"}
              variants={itemVariants}
            />
            <InfoCard
              icon={<FiUser className="text-purple-600" />}
              label="Gender"
              value={userData.gender || "Not specified"}
              variants={itemVariants}
            />
            <InfoCard
              icon={<FiCalendar className="text-purple-600" />}
              label="Age"
              value={userData.age || "Not specified"}
              variants={itemVariants}
            />
            <InfoCard
              icon={<FiClock className="text-purple-600" />}
              label="Last Login"
              value={new Date(userData.lastLogin).toLocaleString("en-IN", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
              variants={itemVariants}
            />
            <InfoCard
              icon={<FiCalendar className="text-purple-600" />}
              label="Account Created"
              value={new Date(userData.createdAt).toLocaleString("en-IN", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
              full
              variants={itemVariants}
            />
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="p-6 border-t border-slate-100 flex flex-col sm:flex-row justify-center gap-3"
          >
            {/* Home Button */}
            <Link href="/">
              <motion.button
                whileHover={{
                  scale: 1.02,
                  backgroundColor: "#2563EB", // blue-600
                  boxShadow: "0 4px 12px rgba(37, 99, 235, 0.3)",
                }}
                whileTap={{ scale: 0.98 }}
                className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
              >
                <FiHome />
                Home
              </motion.button>
            </Link>

            {/* Dashboard Button */}
            <Link href="/dashboard">
            <motion.button
              whileHover={{
                scale: 1.02,
                backgroundColor: "#10B981", // emerald-500
                boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
              }}
              whileTap={{ scale: 0.98 }}
              className="px-5 py-2.5 bg-emerald-500 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
            >
              <FiBarChart2 />
              Dashboard
            </motion.button>
            </Link>

            {/* Logout Button */}
            <motion.button
              whileHover={{
                scale: 1.02,
                backgroundColor: "#DC2626", // red-600
                boxShadow: "0 4px 12px rgba(220, 38, 38, 0.3)",
              }}
              whileTap={{ scale: 0.98 }}
              className="px-5 py-2.5 bg-red-500 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
              onClick={() => logout(true)}
            >
              <FiLogOut />
              Logout
            </motion.button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

const InfoCard = ({ icon, label, value, full, valueClass, variants }) => (
  <motion.div
    variants={variants}
    className={`bg-slate-50 rounded-lg p-4 ${full ? "md:col-span-2" : ""}`}
    whileHover={{
      y: -2,
      backgroundColor: "#F8FAFC",
      transition: { duration: 0.2 },
    }}
  >
    <div className="flex items-start gap-3">
      <div className="p-2 bg-purple-100 rounded-lg text-purple-600">{icon}</div>
      <div className="flex-1">
        <p className="text-xs text-slate-500 font-medium uppercase tracking-wide mb-1">
          {label}
        </p>
        <p className={`text-slate-800 font-medium ${valueClass || ""}`}>
          {value}
        </p>
      </div>
    </div>
  </motion.div>
);

export default Profile;
