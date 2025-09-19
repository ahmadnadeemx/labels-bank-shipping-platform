import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiDownload,
  FiUpload,
  FiEye,
  FiEdit,
  FiRefreshCw,
  FiCheckCircle,
  FiClock,
  FiAlertCircle,
  FiUser,
  FiChevronDown,
  FiChevronUp,
  FiFileText,
} from "react-icons/fi";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const StatusBadge = ({ status }) => {
  const statusConfig = {
    pending: {
      icon: FiClock,
      color: "bg-gradient-to-r from-amber-400 to-orange-500 text-white",
      text: "Pending",
    },
    processing: {
      icon: FiAlertCircle,
      color: "bg-gradient-to-r from-orange-400 to-red-500 text-white",
      text: "Processing",
    },
    completed: {
      icon: FiCheckCircle,
      color: "bg-gradient-to-r from-green-500 to-emerald-500 text-white",
      text: "Completed",
    },
  };

  const config = statusConfig[status] || statusConfig.pending;
  const Icon = config.icon;
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}
    >
      <Icon className="mr-1 h-3 w-3" />
      {config.text}
    </motion.span>
  );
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

const OrderTable = ({
  orders,
  loading,
  pagination,
  onPageChange,
  onOrderSelect,
  onRefresh,
}) => {
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "ascending",
  });

  const navigate = useNavigate();

  const requestSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  // Animation variants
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

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white dark:bg-gray-900 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700"
      >
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded-md w-1/4"></div>
        </div>
        <div className="p-4 space-y-4">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="flex items-center space-x-4 p-4 border-b border-gray-100 dark:border-gray-800"
            >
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
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.4 }}
      className="bg-white dark:bg-gray-900 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700"
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Orders ({pagination.total || 0})
        </h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onRefresh}
          className="flex items-center text-cyan-600 hover:text-cyan-800 dark:text-cyan-400 dark:hover:text-cyan-300 px-3 py-2 rounded-lg hover:bg-cyan-50 dark:hover:bg-cyan-900/20 transition-colors"
        >
          <FiRefreshCw className="mr-2" />
          Refresh
        </motion.button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              {[
                { key: "_id", label: "Order ID" },
                { key: "userId.name", label: "Customer" },
                { key: "inputFile.name", label: "File" },
                { key: "labelCount", label: "Labels" },
                { key: "totalAmount", label: "Amount" },
                { key: "status", label: "Status" },
                { key: "createdAt", label: "Created" },
                { key: null, label: "Actions" },
              ].map((column) => (
                <th
                  key={column.label}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-cyan-400 uppercase tracking-wider cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  onClick={() => column.key && requestSort(column.key)}
                >
                  <motion.div
                    className="flex items-center"
                    whileHover={{ scale: 1.05 }}
                  >
                    {column.label}
                    {column.key && (
                      <span className="ml-1 inline-block transition-transform duration-300 ease-in-out">
                        <AnimatePresence>
                          {sortConfig.key === column.key && (
                            <motion.span
                              key={column.key}
                              initial={{ opacity: 0, x: 50 }}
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
              {orders.map((order, index) => (
                <motion.tr
                  key={order._id}
                  custom={index}
                  variants={tableRowVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  onClick={() => onOrderSelect(order)}
                  className="cursor-pointer transition-all duration-200 group"
                  whileHover={{
                    backgroundColor: "rgba(243, 244, 246, 0.5)", // light gray for light mode
                    transition: { duration: 0.2 },
                  }}
                  // Dark mode hover background
                  style={{
                    backgroundColor: "transparent",
                  }}
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white group-hover:bg-gray-50 dark:group-hover:bg-gray-800/50 transition-colors">
                    #{order._id.slice(-8)}
                  </td>
                  <td
                    className="px-6 py-4 whitespace-nowrap group-hover:bg-gray-50 dark:group-hover:bg-gray-800/50 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/users/user/${order?.user?._id}`);
                    }}
                  >
                    <div className="flex items-center">
                      <motion.div
                        whileHover={{ rotate: [0, -5, 0], scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                        className="flex-shrink-0 h-8 w-8 rounded-full bg-gradient-to-br from-cyan-100 to-teal-100 dark:from-cyan-900/50 dark:to-teal-900/50 flex items-center justify-center border border-cyan-200 dark:border-cyan-700"
                      >
                        <FiUser className="text-cyan-600 dark:text-cyan-400 w-4 h-4" />
                      </motion.div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {order.user?.name || "Unknown"}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-cyan-500/70">
                          {order.user?.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white group-hover:bg-gray-50 dark:group-hover:bg-gray-800/50 transition-colors">
                    {order.inputFile?.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white group-hover:bg-gray-50 dark:group-hover:bg-gray-800/50 transition-colors">
                    {order.labelCount}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white group-hover:bg-gray-50 dark:group-hover:bg-gray-800/50 transition-colors">
                    ${order.totalAmount?.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap group-hover:bg-gray-50 dark:group-hover:bg-gray-800/50 transition-colors">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 group-hover:bg-gray-50 dark:group-hover:bg-gray-800/50 transition-colors">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td
                    className="px-6 py-4 whitespace-nowrap text-sm font-medium group-hover:bg-gray-50 dark:group-hover:bg-gray-800/50 transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onOrderSelect(order)}
                        className="text-cyan-600 hover:text-cyan-900 dark:text-cyan-400 dark:hover:text-cyan-300 p-1.5 rounded-lg hover:bg-cyan-50 dark:hover:bg-cyan-900/20 transition-colors"
                        title="View Details"
                      >
                        <FiEye className="h-5 w-5" />
                      </motion.button>
                      {order.status === "processing" && (
                        <motion.button
                          whileHover={{ scale: 1.1, y: -2 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => onOrderSelect(order)}
                          className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300 p-1.5 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors"
                          title="Upload Output"
                        >
                          <FiUpload className="h-5 w-5" />
                        </motion.button>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {orders.length === 0 && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center py-16 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-lg border border-dashed border-gray-300 dark:border-cyan-500/30 m-4"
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
              <FiFileText className="w-16 h-16" />
            </motion.div>
          </motion.div>

          <motion.h3
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="text-2xl font-bold text-gray-800 dark:text-cyan-400 mb-3"
          >
            No orders found
          </motion.h3>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto"
          >
            Try adjusting your search or filter criteria
          </motion.p>
        </motion.div>
      )}

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="px-6 py-4 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700 dark:text-gray-300">
              Showing page {pagination.page} of {pagination.totalPages}
            </div>
            <div className="flex space-x-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onPageChange(pagination.page - 1)}
                disabled={pagination.page === 1}
                className="px-3 py-1 rounded-md bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-sm text-gray-700 dark:text-gray-300 disabled:opacity-50 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                Previous
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onPageChange(pagination.page + 1)}
                disabled={pagination.page === pagination.totalPages}
                className="px-3 py-1 rounded-md bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-sm text-gray-700 dark:text-gray-300 disabled:opacity-50 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              >
                Next
              </motion.button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default OrderTable;
