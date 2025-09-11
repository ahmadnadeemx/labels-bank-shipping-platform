import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useUserContext } from "../../../context/UserContext";
import {
  FiEdit2,
  FiTrash2,
  FiArrowLeft,
  FiCalendar,
  FiPhone,
  FiMail,
  FiUser,
  FiCheckCircle,
  FiClock,
  FiActivity,
  FiGlobe,
  FiHash,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { useDeleteModal } from "../../../context/DeleteModalcontext";
import { FaEdit, FaTrash } from "react-icons/fa";

const User = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users, handleDeleteUser } = useUserContext();
  const [user, setUser] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { openDeleteModal } = useDeleteModal();

  useEffect(() => {
    const foundUser = users.find((user) => user._id === id);
    setUser(foundUser || null);

    // Simulate image loading for avatar animation
    const timer = setTimeout(() => {
      setImageLoaded(true);
    }, 300);

    return () => clearTimeout(timer);
  }, [users, id]);

  const handleDelete = () => {
    if (!user) return;

    openDeleteModal(
      {
        heading: "Delete User",
        firstStr: "Are you sure you want to delete",
        main: `${user.name} Account `,
        lastStr: "? This action cannot be undone.",
      },
      async () => {
        await handleDeleteUser(id);
        navigate("/users");
      },
      () => {}
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Never";
    const options = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const calculateAccountAge = () => {
    if (!user?.createdAt) return "0 days";
    const created = new Date(user.createdAt);
    const now = new Date();
    const diffTime = Math.abs(now - created);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return `${diffDays} day${diffDays !== 1 ? "s" : ""}`;
  };

  const calculateDaysSinceLastLogin = () => {
    if (!user?.lastLogin) return null;
    const lastLogin = new Date(user.lastLogin);
    const now = new Date();
    return Math.floor((now - lastLogin) / (1000 * 60 * 60 * 24));
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  const avatarVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 150,
        damping: 10,
        delay: 0.2,
      },
    },
  };

  const badgeVariants = {
    hidden: { scale: 0 },
    visible: {
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 200,
        delay: 0.5,
      },
    },
  };

  const cardHoverVariants = {
    rest: {
      y: 0,
      transition: {
        duration: 0.2,
        type: "tween",
        ease: "easeIn",
      },
    },
    hover: {
      y: -5,
      boxShadow:
        "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      transition: {
        duration: 0.3,
        type: "tween",
        ease: "easeOut",
      },
    },
  };

  // Button Variants
  const btnVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 10,
        duration: 0.4,
      },
    },
    hover: {
      scale: 1.08,
      y: -2,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 8,
      },
    },
    tap: {
      scale: 0.95,
      y: 1,
      transition: { duration: 0.15 },
    },
  };

  if (!user) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-500"
        ></motion.div>
      </div>
    );
  }

  return (
    <div className="p-2 md:p-6">
      <AnimatePresence mode="wait">
        <motion.div
          key={user._id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-2 md:p-6 border border-gray-200 dark:border-cyan-500/20">
            {/* Header with back button */}
            <motion.div
              className="flex flex-row md:flex-row justify-between md:items-center items-start  mt-2 md:mt-0 gap-3 md:gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Back button (hidden on mobile) */}
              <motion.button
                variants={itemVariants}
                onClick={() => navigate("/users")}
                className="hidden sm:flex items-center text-cyan-600 dark:text-cyan-400 hover:text-cyan-800 dark:hover:text-cyan-300 transition-colors order-1 md:order-none whitespace-nowrap"
                whileHover={{ x: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiArrowLeft className="mr-2" />
                Back to Users
              </motion.button>

              {/* Title */}
              <motion.h1
                variants={itemVariants}
                className="text-lg sm:text-2xl md:text-3xl font-bold text-cyan-700 dark:text-cyan-400 text-center w-full order-0 md:order-none"
              >
                User Profile
              </motion.h1>

              {/* Action buttons */}
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-row gap-2 sm:gap-3 w-full sm:w-auto justify-center order-2 md:order-none"
              >
                {/* Edit button */}
                <motion.button
                  variants={btnVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  whileTap="tap"
                  onClick={() => navigate(`/users/edit/${user._id}`)}
                  className="blue_btn flex items-center justify-center"
                >
                  <FiEdit2 className="w-4 h-4 block lg:hidden text-lg" />
                  <span className="hidden lg:inline">Edit</span>
                </motion.button>

                {/* Delete button */}
                <motion.button
                  variants={btnVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  whileTap="tap"
                  onClick={handleDelete}
                  disabled={deleting}
                  className="red_btn flex items-center justify-center"
                >
                  {deleting ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="rounded-full h-4 w-4 border-t-2 border-b-2 border-white"
                    />
                  ) : (
                    <>
                      <FiTrash2 className="block lg:hidden text-lg" />
                      <span className="hidden lg:inline">Delete</span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            </motion.div>

            <motion.div
              className="border-t border-gray-200 dark:border-gray-700 my-4"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.5, duration: 0.5 }}
            ></motion.div>

            {/* User Info Section */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {/* Left Column - Avatar and Basic Info */}
              <motion.div
                className="md:col-span-1 bg-gray-50 dark:bg-gray-800 p-3 md:p-6 rounded-lg"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="flex flex-col items-center">
                  <motion.div
                    className="relative group mb-2"
                    variants={avatarVariants}
                    initial="hidden"
                    animate={imageLoaded ? "visible" : "hidden"}
                  >
                    <motion.div
                      className="w-20 h-20 lg:w-32 lg:h-32 rounded-full bg-cyan-100 dark:bg-cyan-900/50 flex items-center justify-center border-2 border-cyan-300 dark:border-cyan-700 lg:mb-4 transition-all duration-300"
                      whileHover={{ scale: 1.05, rotate: 2 }}
                      animate={{
                        borderColor: ["#22d3ee", "#06b6d4", "#22d3ee"], // cyan-300 → cyan-500 → cyan-300
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatType: "loop",
                        ease: "easeInOut",
                      }}
                    >
                      <motion.span
                        className="text-4xl text-cyan-600 dark:text-cyan-400 font-medium"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                      >
                        {user.name?.charAt(0).toUpperCase()}
                      </motion.span>
                    </motion.div>

                    {user.isVerified && (
                      <motion.div
                        className="absolute -bottom-0 -right-0  lg:-right-1 lg:bottom-3 bg-green-500 rounded-full p-1.5 shadow-md"
                        variants={badgeVariants}
                        initial="hidden"
                        animate="visible"
                        whileHover={{ scale: 1.2, rotate: 10 }}
                      >
                        <FiCheckCircle className="h-3 w-3 lg:h-5 lg:w-5 text-white" />
                      </motion.div>
                    )}
                  </motion.div>

                  <motion.h2
                    className="text-xl font-semibold text-gray-900 dark:text-white mb-2 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    {user.name}
                  </motion.h2>

                  <motion.div
                    className="flex flex-wrap justify-center gap-2 mb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    {user.gender && (
                      <motion.span
                        whileHover={{ scale: 1.05 }}
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          user.gender?.toLowerCase() === "male"
                            ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                            : user.gender?.toLowerCase() === "female"
                            ? "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200"
                            : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                        }`}
                      >
                        {user.gender}
                      </motion.span>
                    )}

                    <motion.span
                      whileHover={{ scale: 1.05 }}
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        user.isVerified
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                          : "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
                      }`}
                    >
                      {user.isVerified ? "Verified" : "Unverified"}
                    </motion.span>

                    {user.age && (
                      <motion.span
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
                      >
                        Age: {user.age}
                      </motion.span>
                    )}
                  </motion.div>

                  <motion.div
                    className="w-full space-y-3"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <motion.div
                      variants={itemVariants}
                      className="flex items-center text-gray-600 dark:text-gray-300 p-2 bg-white dark:bg-gray-900 rounded-lg border border-gray-300 dark:border-none"
                      whileHover={{ x: 5 }}
                    >
                      <FiCalendar className="mr-2 text-gray-400" />
                      <span>Joined: {formatDate(user.createdAt)}</span>
                    </motion.div>

                    <motion.div
                      variants={itemVariants}
                      className="flex items-center text-gray-600 dark:text-gray-300 p-2 bg-white dark:bg-gray-900 rounded-lg border border-gray-300 dark:border-none"
                      whileHover={{ x: 5 }}
                    >
                      <FiClock className="mr-2 text-gray-400" />
                      <span>
                        Last active:{" "}
                        {user.lastLogin ? formatDate(user.lastLogin) : "Never"}
                      </span>
                    </motion.div>

                    <motion.div
                      variants={itemVariants}
                      className="flex items-center text-gray-600 dark:text-gray-300 p-2 bg-white dark:bg-gray-900 rounded-lg border border-gray-300 dark:border-none"
                      whileHover={{ x: 5 }}
                    >
                      <FiActivity className="mr-2 text-gray-400" />
                      <span>Account age: {calculateAccountAge()}</span>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Right Column - Detailed Info */}
              <motion.div
                className="md:col-span-3 bg-gray-50 dark:bg-gray-800 p-3 md:p-6 rounded-lg"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                {/* Contact Information Section */}
                <motion.div
                  className="mb-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <motion.h3
                    className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center"
                    initial={{ x: -20 }}
                    animate={{ x: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <FiUser className="mr-2 text-cyan-600 dark:text-cyan-400" />
                    Contact Information
                  </motion.h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <motion.div
                      variants={cardHoverVariants}
                      initial="rest"
                      whileHover="hover"
                      className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700"
                    >
                      <div className="flex items-center text-blue-600 dark:text-blue-400 mb-2">
                        <FiMail className="mr-2" />
                        <span className="font-medium">Email</span>
                      </div>
                      <a
                        href={`mailto:${user.email}`}
                        className="text-gray-600 dark:text-gray-300 break-all hover:text-blue-600 dark:hover:text-blue-400 transition-colors hover:underline"
                      >
                        {user.email}
                      </a>
                    </motion.div>

                    <motion.div
                      variants={cardHoverVariants}
                      initial="rest"
                      whileHover="hover"
                      className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700"
                    >
                      <div className="flex items-center text-green-600 dark:text-green-400 mb-2">
                        <FiPhone className="mr-2" />
                        <span className="font-medium">Phone</span>
                      </div>
                      {user.contactNo ? (
                        <a
                          href={`tel:${user.contactNo}`}
                          className="text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 transition-colors hover:underline"
                        >
                          {user.contactNo}
                        </a>
                      ) : (
                        <span className="text-gray-400 dark:text-gray-500">
                          Not provided
                        </span>
                      )}
                    </motion.div>
                  </div>
                </motion.div>

                <motion.div
                  className="border-t border-gray-200 dark:border-gray-700 my-6"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                ></motion.div>

                {/* Activity Section */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 }}
                >
                  <motion.h3
                    className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center"
                    initial={{ x: -20 }}
                    animate={{ x: 0 }}
                    transition={{ delay: 1.0 }}
                  >
                    <FiActivity className="mr-2 text-cyan-600 dark:text-cyan-400" />
                    Activity
                  </motion.h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <motion.div
                      variants={cardHoverVariants}
                      initial="rest"
                      whileHover="hover"
                      className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700"
                    >
                      <div className="flex items-center text-purple-600 dark:text-purple-400 mb-2">
                        <FiCalendar className="mr-2" />
                        <span className="font-medium">Account Created</span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300">
                        {formatDate(user.createdAt)}
                      </p>
                      <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                        {calculateAccountAge()} old
                      </p>
                    </motion.div>

                    <motion.div
                      variants={cardHoverVariants}
                      initial="rest"
                      whileHover="hover"
                      className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700"
                    >
                      <div className="flex items-center text-amber-600 dark:text-amber-400 mb-2">
                        <FiClock className="mr-2" />
                        <span className="font-medium">Last Login</span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300">
                        {user.lastLogin
                          ? formatDate(user.lastLogin)
                          : "Never logged in"}
                      </p>
                      {user.lastLogin && (
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                          {calculateDaysSinceLastLogin()} days ago
                        </p>
                      )}
                    </motion.div>

                    {user.lastVisit && (
                      <motion.div
                        variants={cardHoverVariants}
                        initial="rest"
                        whileHover="hover"
                        className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700"
                      >
                        <div className="flex items-center text-indigo-600 dark:text-indigo-400 mb-2">
                          <FiGlobe className="mr-2" />
                          <span className="font-medium">Last Visit</span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-300">
                          {formatDate(user.lastVisit)}
                        </p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                          {Math.floor(
                            (new Date() - new Date(user.lastVisit)) /
                              (1000 * 60 * 60 * 24)
                          )}{" "}
                          days ago
                        </p>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default User;
