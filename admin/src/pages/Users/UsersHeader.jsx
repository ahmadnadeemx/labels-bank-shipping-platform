import React from "react";
import {
  FiChevronUp,
  FiDownload,
  FiFilter,
  FiSearch,
  FiUsers,
} from "react-icons/fi";
import { motion } from "framer-motion";

const UsersHeader = ({
  filteredUsers,
  filterOpen,
  setFilterOpen,
  exportAllUsers,
  searchQuery,
  setSearchQuery,
}) => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full flex flex-col gap-4 lg:gap-6 mb-3 md:mb-6 px-1 md:px-0"
    >
      {/* Title and top actions */}
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">
        {/* Title and Count */}
        <div className="flex flex-col md:flex-row md:items-center gap-3">
          <h1 className="relative flex items-center gap-2 text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
            <FiUsers className="text-white p-2 rounded-lg w-9 h-9 md:w-10 md:h-12 bg-gradient-to-b from-blue-500 to-cyan-500" />
            Users Management
            {/* Mobile badge */}
            <span className="absolute -top-1 -right-2 md:hidden flex items-center justify-center w-6 h-6 rounded-full bg-cyan-600 text-white text-xs font-bold shadow-md">
              {filteredUsers.length}
            </span>
          </h1>

          {/* Tablet/Desktop badge */}
          <span className="hidden md:inline px-3 py-1 bg-cyan-100 dark:bg-cyan-900/60 text-cyan-900 dark:text-cyan-100 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap">
            {filteredUsers.length} {filteredUsers.length === 1 ? "User" : "Users"}
          </span>
        </div>

        {/* Buttons and Search aligned in one row for xl and above */}
        <div className="hidden xl:flex items-center gap-3 w-full xl:w-auto">
          {/* Filter Button */}
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="neutral_btn flex items-center justify-center gap-2"
          >
            <FiFilter className="h-5 w-5" />
            <span className="text-sm font-medium whitespace-nowrap">Filters</span>
            <FiChevronUp
              className={`transition-transform duration-200 ${
                !filterOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Export Button */}
          <button
            onClick={exportAllUsers}
            className="blue_btn flex items-center justify-center gap-2"
          >
            <FiDownload className="h-5 w-5" />
            <span className="whitespace-nowrap">Export All</span>
          </button>

          {/* Search Input inline */}
          <div className="relative w-72">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-cyan-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-cyan-500/30 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-200 placeholder-gray-400 dark:placeholder-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm transition-all rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Search and Buttons for < xl screens */}
      <div className="flex flex-col gap-3 w-full xl:hidden">
        {/* Buttons stacked */}
        <div className="flex flex-row gap-3 w-full">
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="neutral_btn flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <FiFilter className="h-5 w-5" />
            <span className="text-sm font-medium whitespace-nowrap">Filters</span>
            <FiChevronUp
              className={`transition-transform duration-200 ${
                !filterOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <button
            onClick={exportAllUsers}
            className="blue_btn flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <FiDownload className="h-5 w-5" />
            <span className="hidden sm:inline whitespace-nowrap">Export All</span>
          </button>
        </div>

        {/* Search full width below buttons */}
        <div className="relative w-full">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-cyan-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-1 md:py-2 border border-gray-300 dark:border-cyan-500/30 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-200 placeholder-gray-400 dark:placeholder-cyan-400/50 focus:outline-none focus:ring-2 focus:ring-cyan-500 shadow-sm transition-all rounded-full"
          />
        </div>
      </div>
    </motion.header>
  );
};

export default UsersHeader;
