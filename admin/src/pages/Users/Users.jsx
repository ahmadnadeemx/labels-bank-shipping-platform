import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useUserContext } from "../../../context/UserContext";
import {
  FiEdit2,
  FiTrash2,
  FiSearch,
  FiDownload,
  FiXCircle,
  FiCheckCircle,
  FiMail,
  FiPhone,
  FiClock,
  FiCalendar,
  FiEye,
  FiUsers,
  FiUser,
  FiPlus,
  FiFilter,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";
import Swal from "sweetalert2";
import Papa from "papaparse";
import { formatDateTime } from "../../../utils/dateUtils";
import { useDeleteModal } from "../../../context/DeleteModalcontext";
import FilterPanel from "./FilterPanel";
import UsersHeader from "./UsersHeader";

// Main Users Component
const Users = () => {
  const navigate = useNavigate();
  const { users, handleDeleteUser } = useUserContext();
  const [searchQuery, setSearchQuery] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "ascending",
  });
  const [filterOpen, setFilterOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState("All");
  const [genderFilter, setGenderFilter] = useState("All");
  const [isLoading, setIsLoading] = useState(true);
  const { openDeleteModal } = useDeleteModal();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!filterOpen) {
      setStatusFilter("All");
      setGenderFilter("All");
    }
  }, [filterOpen]);

  // Filter and sort users
  const filteredUsers = useMemo(() => {
    let result = users.filter(
      (user) =>
        user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Apply status filter
    if (statusFilter !== "All") {
      result = result.filter((user) =>
        statusFilter === "verified" ? user.isVerified : !user.isVerified
      );
    }

    if (genderFilter !== "All") {
      result = result.filter((user) => user.gender === genderFilter);
    }

    // Apply sorting
    if (sortConfig.key) {
      result.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === "ascending" ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === "ascending" ? 1 : -1;
        }
        return 0;
      });
    }

    return result;
  }, [users, searchQuery, sortConfig, statusFilter, genderFilter]);

  const requestSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const handleDelete = (id, userName) => {
    openDeleteModal(
      {
        heading: "Confirm User Deletion",
        firstStr: "Are you sure you want to delete",
        main: userName || "this user",
        lastStr: "Account ? This action cannot be undone.",
      },
      async () => {
        try {
          await handleDeleteUser(id);
        } catch (error) {
          console.error("Error deleting user:", error);
          throw error;
        }
      },
      () => {
        console.log("User deletion canceled");
      }
    );
  };

  const exportAllUsers = () => {
    if (users.length === 0) {
      Swal.fire({
        title: "No Data",
        text: "There are no users to export.",
        icon: "info",
        background: "#1f2937",
        color: "#fff",
      });
      return;
    }

    const csvData = users.map((user) => ({
      "User ID": user._id,
      Name: user.name || "N/A",
      Email: user.email || "N/A",
      "Phone Number": user.contactNo || "N/A",
      Age: user.age || "N/A",
      Gender: user.gender || "N/A",
      Status: user.isVerified ? "Verified" : "Unverified",
      "Account Created": user.createdAt
        ? formatDateTime(user.createdAt)
        : "N/A",
      "Last Login": user.lastLogin ? formatDateTime(user.lastLogin) : "Never",
      "Last Visit": user.lastVisit ? formatDateTime(user.lastVisit) : "Never",
    }));

    const csv = Papa.unparse(csvData, {
      quotes: true,
      header: true,
      delimiter: ",",
      newline: "\r\n",
    });

    downloadCSV(csv, "users_export.csv");
  };

  const exportSingleUser = (user) => {
    const csvData = [
      {
        "User ID": user._id,
        Name: user.name || "N/A",
        Email: user.email || "N/A",
        "Phone Number": user.contactNo || "N/A",
        Age: user.age || "N/A",
        Gender: user.gender || "N/A",
        Status: user.isVerified ? "Verified" : "Unverified",
        "Account Created": user.createdAt
          ? formatDateTime(user.createdAt)
          : "N/A",
        "Last Login": user.lastLogin ? formatDateTime(user.lastLogin) : "Never",
        "Last Visit": user.lastVisit ? formatDateTime(user.lastVisit) : "Never",
      },
    ];

    const csv = Papa.unparse(csvData, {
      quotes: true,
      header: true,
      delimiter: ",",
      newline: "\r\n",
    });

    downloadCSV(csv, `user_${user.name?.replace(/\s+/g, "_") || user._id}.csv`);
  };
  const [showDownloadPopup, setShowDownloadPopup] = useState(false);

  const downloadCSV = (csv, filename) => {
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setShowDownloadPopup(true);
    setTimeout(() => {
      setShowDownloadPopup(false);
    }, 1000);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.2,
        staggerChildren: 0.05,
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
        damping: 15,
        stiffness: 200,
      },
    },
  };

  const tableRowVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: (i) => ({
      x: 0,
      opacity: 1,
      transition: {
        delay: i * 0.03,
        type: "spring",
        damping: 20,
        stiffness: 300,
      },
    }),
    exit: {
      x: 50,
      opacity: 0,
      transition: { duration: 0.2 },
    },
  };

  const shimmerVariants = {
    initial: { x: -1000 },
    animate: {
      x: 1000,
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop",
          duration: 1.2,
          ease: "easeInOut",
        },
      },
    },
  };

  // Table container animation
  const tableContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.05,
      },
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="p-2 md:p-4 m-2 md:m-4 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-950 rounded-xl  shadow-lg border border-gray-200 dark:border-cyan-500/20"
    >
      {/* Header */}
      <UsersHeader
        filteredUsers={filteredUsers}
        filterOpen={filterOpen}
        setFilterOpen={setFilterOpen}
        exportAllUsers={exportAllUsers}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <searchQuery
        filteredUsers={filteredUsers}
        filterOpen={filterOpen}
        setFilterOpen={setFilterOpen}
        exportAllUsers={exportAllUsers}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      {/* Filter Panel */}
      <FilterPanel
        filterOpen={filterOpen}
        genderFilter={genderFilter}
        setGenderFilter={setGenderFilter}
      />

      {/* Table Container with smooth animation */}
      <motion.div
        layout
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700 shadow-md"
      >
        <div className="max-h-[800px] overflow-auto">
          {isLoading ? (
            Array.from({ length: users?.length }).map((_, index) => (
              <div
                key={index}
                className="p-4 border-b border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center space-x-4">
                  <div className="rounded-full bg-gray-200 dark:bg-gray-700 h-10 w-10 relative overflow-hidden">
                    <motion.div
                      variants={shimmerVariants}
                      initial="initial"
                      animate="animate"
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-1/2 h-full"
                    />
                  </div>
                  <div className="flex-1 space-y-2 py-1">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded relative overflow-hidden">
                      <motion.div
                        variants={shimmerVariants}
                        initial="initial"
                        animate="animate"
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-1/2 h-full"
                      />
                    </div>
                    <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-5/6 relative overflow-hidden">
                      <motion.div
                        variants={shimmerVariants}
                        initial="initial"
                        animate="animate"
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-1/2 h-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : filteredUsers.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-center py-16 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-lg md:rounded-xl border border-dashed border-gray-300 dark:border-cyan-500/30 m-2 md:m-4"
            >
              <motion.div
                initial={{ scale: 0.8, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  duration: 0.7,
                  type: "spring",
                  stiffness: 100,
                  delay: 0.2,
                }}
                className="relative mx-auto w-32 h-32 mb-6"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-100 to-teal-100 dark:from-cyan-900/40 dark:to-teal-900/40 rounded-full blur-md opacity-70"></div>
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [1, 0.8, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative flex items-center justify-center w-full h-full text-cyan-500 dark:text-cyan-400"
                >
                  <FiUsers className="w-16 h-16" />
                </motion.div>

                <motion.div
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  className="absolute -top-2 -right-2 w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center"
                >
                  <FiUsers className="text-white w-5 h-5" />
                </motion.div>
              </motion.div>

              <motion.h3
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="text-2xl font-bold text-gray-800 dark:text-cyan-400 mb-3"
              >
                No users found
              </motion.h3>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto"
              >
                {searchQuery || statusFilter !== "All" || genderFilter !== "All"
                  ? "Try adjusting your search or filter criteria"
                  : "Get started by adding your first user to the system"}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.4 }}
              >
                {!(
                  searchQuery ||
                  statusFilter !== "All" ||
                  genderFilter !== "All"
                ) ? (
                  <></>
                ) : (
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setSearchQuery("");
                      setStatusFilter("All");
                      setGenderFilter("All");
                      setFilterOpen(false);
                    }}
                    className="inline-flex items-center gap-2 neutral_btn"
                  >
                    <FiXCircle className="w-4 h-4" />
                    Clear Filters
                  </motion.button>
                )}
              </motion.div>

              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-cyan-400/30 rounded-full"
                    initial={{
                      x: Math.random() * 100 + "%",
                      y: Math.random() * 100 + "%",
                      scale: 0,
                    }}
                    animate={{
                      scale: [0, 1, 0],
                      opacity: [0, 0.6, 0],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 5,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.table
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="min-w-full divide-y divide-gray-200 dark:divide-gray-700"
            >
              <thead className="bg-gray-50 dark:bg-gray-800 sticky top-0 z-10">
                <tr>
                  {[
                    { key: "name", label: "User" },
                    { key: "gender", label: "Gender" },
                    { key: "email", label: "Email" },
                    { key: "contactNo", label: "Contact" },
                    { key: "isVerified", label: "Status" },
                    { key: "createdAt", label: "Account Created" },
                    { key: "lastLogin", label: "Last Login" },
                    { key: "lastVisit", label: "Last Visit" },
                    { key: null, label: "Actions" },
                  ].map((column) => (
                    <th
                      key={column.label}
                      className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-cyan-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      onClick={() => column.key && requestSort(column.key)}
                    >
                      <motion.div
                        className="flex items-center justify-center"
                        whileHover={{ scale: 1.05 }}
                      >
                        {column.label}
                        {column.key && (
                          <span className="ml-1 inline-block transition-transform duration-300 ease-in-out">
                            <AnimatePresence>
                              {sortConfig.key === column.key && (
                                <motion.span
                                  key={column.key} // Ensure unique key for animation
                                  initial={{ opacity: 0, x: 50   }}
                                  animate={{
                                    opacity: 1,
                                    x: 0,
                                    rotate:
                                      sortConfig.direction === "ascending"
                                        ? 0
                                        : 180,
                                  }}
                                  exit={{ opacity: 0, x: -100 }}
                                  transition={{
                                    duration: 0.3,
                                    ease: "easeInOut",
                                  }}
                                  className="ml-1 inline-block"
                                >
                                  <FiChevronUp className="h-4 w-4" />
                                </motion.span>
                              )}
                            </AnimatePresence>
                          </span>
                        )}
                      </motion.div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                <AnimatePresence mode="popLayout">
                  {filteredUsers.map((user, index) => (
                    <motion.tr
                      key={user._id}
                      custom={index}
                      variants={tableRowVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      onClick={() => navigate(`/users/user/${user._id}`)}
                      className={`cursor-pointer transition-colors duration-200 hover:bg-gray-50 dark:hover:bg-gray-800 ${
                        deletingId === user._id ? "opacity-50" : ""
                      } ${
                        index % 2 === 0
                          ? "bg-gray-50/50 dark:bg-gray-900/50"
                          : ""
                      }`}
                      whileHover={{
                        scale: 1.002,
                        boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
                        transition: { duration: 0.2 },
                      }}
                    >
                      {/* Avatar and Name Column */}
                      <td className="px-6 py-2 md:py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <motion.div
                            whileHover={{ rotate: [0, -5, 0], scale: 1.1 }}
                            transition={{ duration: 0.3 }}
                            className="flex-shrink-0 h-8 w-8 md:h-10 md:w-10 rounded-full bg-gradient-to-br from-cyan-100 to-teal-100 dark:from-cyan-900/50 dark:to-teal-900/50 flex items-center justify-center border border-cyan-200 dark:border-cyan-700"
                          >
                            <span className="text-cyan-600 dark:text-cyan-400 font-medium">
                              {user.name?.charAt(0).toUpperCase() || "U"}
                            </span>
                          </motion.div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900 dark:text-gray-200">
                              {user.name || "Unknown"}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-cyan-500/70">
                              Age: {user.age || "N/A"}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Gender Column */}
                      <td className="px-6 py-2 md:py-4 whitespace-nowrap">
                        <div className="flex items-center justify-center">
                          {user.gender === "Male" ? (
                            <motion.span
                              whileHover={{ scale: 1.05 }}
                              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300"
                            >
                              <FiUser className="mr-1 h-3 w-3" />
                              Male
                            </motion.span>
                          ) : user.gender === "Female" ? (
                            <motion.span
                              whileHover={{ scale: 1.05 }}
                              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-pink-100 text-pink-800 dark:bg-pink-900/50 dark:text-pink-300"
                            >
                              <FiUser className="mr-1 h-3 w-3" />
                              Female
                            </motion.span>
                          ) : (
                            <motion.span
                              whileHover={{ scale: 1.05 }}
                              className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300"
                            >
                              <FiUsers className="mr-1 h-3 w-3" />
                              Other
                            </motion.span>
                          )}
                        </div>
                      </td>

                      {/* Email Column */}
                      <td className="px-6 py-2 md:py-4 whitespace-nowrap">
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          className="text-sm text-gray-900 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer flex items-center group"
                        >
                          <a
                            href={user.email ? `mailto:${user.email}` : "#"}
                            onClick={(e) => {
                              if (!user.email) e.preventDefault();
                              e.stopPropagation();
                            }}
                            className="flex items-center"
                          >
                            <FiMail className="mr-2 h-4 w-4" />
                            <span className="truncate max-w-[180px] hover:underline group-hover:underline">
                              {user.email || "N/A"}
                            </span>
                          </a>
                        </motion.div>
                      </td>

                      {/* Contact Column */}
                      <td className="px-6 py-2 md:py-4 whitespace-nowrap">
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            window.location.href = `tel:${user.contactNo}`;
                          }}
                          className="text-sm text-gray-500 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 cursor-pointer flex items-center group"
                        >
                          <FiPhone className="mr-2 h-4 w-4" />
                          <span className="hover:underline group-hover:underline">
                            {user.contactNo || "N/A"}
                          </span>
                        </motion.div>
                      </td>

                      {/* Verification Status */}
                      <td className="px-6 py-2 md:py-4 whitespace-nowrap">
                        <motion.span
                          whileHover={{ scale: 1.05 }}
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            user.isVerified
                              ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white"
                              : "bg-gradient-to-r from-amber-400 to-orange-500 text-white"
                          }`}
                        >
                          {user.isVerified ? (
                            <span className="flex items-center">
                              <FiCheckCircle className="mr-1 h-3 w-3" />{" "}
                              Verified
                            </span>
                          ) : (
                            <span className="flex items-center">
                              <FiXCircle className="mr-1 h-3 w-3" /> Unverified
                            </span>
                          )}
                        </motion.span>
                      </td>

                      {/* Account Created */}
                      <td className="px-6 py-2 md:py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <FiCalendar className="mr-2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {user.createdAt
                              ? formatDateTime(user.createdAt)
                              : "N/A"}
                          </span>
                        </div>
                      </td>

                      {/* Last Login */}
                      <td className="px-6 py-2 md:py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <FiClock className="mr-2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {user.lastLogin
                              ? formatDateTime(user.lastLogin)
                              : "Never"}
                          </span>
                        </div>
                      </td>

                      {/* Last Visit */}
                      <td className="px-6 py-2 md:py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <FiEye className="mr-2 h-4 w-4 text-gray-400 dark:text-gray-500" />
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {user.lastVisit
                              ? formatDateTime(user.lastVisit)
                              : "Never"}
                          </span>
                        </div>
                      </td>

                      {/* Actions */}
                      <td
                        className="px-6 py-2 md:py-4 whitespace-nowrap text-right text-sm font-medium"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex justify-end items-center space-x-3">
                          <motion.button
                            whileHover={{ scale: 1.1, y: -2 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              exportSingleUser(user);
                            }}
                            className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-cyan-400 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                            title="Download User Data"
                          >
                            <FiDownload className="h-5 w-5" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1, y: -2 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/users/edit/${user._id}`);
                            }}
                            className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 p-1.5 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                            title="Edit User"
                          >
                            <FiEdit2 className="h-5 w-5" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1, y: -2 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(user._id, user.name);
                            }}
                            className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                            title="Delete User"
                          >
                            <FiTrash2 className="h-5 w-5" />
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </motion.table>
          )}
        </div>
      </motion.div>
      {/* Download Complete Animation */}
      <AnimatePresence>
        {showDownloadPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-md bg-black/30"
          >
            <motion.div
              initial={{ y: 200, opacity: 0 }}
              animate={{
                y: 0,
                opacity: 1,
                transition: {
                  type: "spring",
                  stiffness: 400,
                  damping: 25,
                },
              }}
              exit={{
                y: 200,
                opacity: 0,
                transition: { duration: 0.3 },
              }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6 sm:p-8 w-[90%] max-w-sm text-center"
            >
              <div className="flex flex-col items-center">
                <div className="bg-gradient-to-r from-cyan-500 to-teal-500 p-3 rounded-full mb-4 shadow-md">
                  <FiCheckCircle className="text-white text-3xl" />
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                  Download Complete
                </h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Your CSV file has been successfully downloaded.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Users;
