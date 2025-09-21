import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FiX,
  FiDownload,
  FiUpload,
  FiUser,
  FiMail,
  FiPhone,
  FiFileText,
  FiDollarSign,
  FiTag,
  FiCalendar,
  FiClock,
  FiCheckCircle,
  FiAlertCircle,
  FiEdit3,
  FiSave,
  FiArrowLeft,
  FiExternalLink,
  FiChevronRight,
} from "react-icons/fi";
import { useParams, useNavigate } from "react-router-dom";
import {
  getOrderById,
  updateOrder,
  uploadOutputFile,
  downloadInputFile,
  downloadOutputFile,
} from "../../../Apis/orderApis";
import toast from "react-hot-toast";
import { duration } from "@mui/material";

const StatusBadge = ({ status }) => {
  const statusConfig = {
    pending: {
      icon: FiClock,
      color: "bg-gradient-to-r from-amber-400 to-orange-500",
      text: "Pending Payment",
      pulse: true,
    },
    processing: {
      icon: FiAlertCircle,
      color: "bg-gradient-to-r from-blue-500 to-indigo-500",
      text: "Processing",
      pulse: true,
    },
    completed: {
      icon: FiCheckCircle,
      color: "bg-gradient-to-r from-green-500 to-emerald-500",
      text: "Completed",
      pulse: false,
    },
  };

  const config = statusConfig[status] || statusConfig.pending;
  const Icon = config.icon;

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className={`inline-flex items-center 
        px-2.5 py-1 text-xs 
        sm:px-3 sm:py-1.5 sm:text-sm 
        md:px-4 md:py-2 md:text-base
        rounded-full font-medium text-white 
        ${config.color} ${config.pulse ? "animate-pulse" : ""} shadow-md`}
    >
      <Icon className="mr-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" />
      {config.text}
    </motion.span>
  );
};

const OrderPage = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [note, setNote] = useState("");
  const [isEditingNote, setIsEditingNote] = useState(false);

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const response = await getOrderById(orderId);
      if (response?.success) {
        setOrder(response.data);
        setNote(response.data.note || "");
      }
    } catch (error) {
      toast.error("Failed to fetch order details");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("outputFile", file);

      const response = await uploadOutputFile(order._id, formData);
      if (response?.success) {
        toast.success("Output file uploaded successfully");
        setOrder(response.data);
        fetchOrder(); // Refresh data
      }
    } catch (error) {
      toast.error("Failed to upload file");
    } finally {
      setUploading(false);
    }
  };

  const handleDownloadInput = async () => {
    try {
      await downloadInputFile(order._id);
      toast.success("Download started successfully");
    } catch (error) {
      toast.error("Failed to download file");
    }
  };

  const handleDownloadOutput = async () => {
    try {
      await downloadOutputFile(order._id);
      toast.success("Download started successfully");
    } catch (error) {
      toast.error("Failed to download file");
    }
  };

  const handleSaveNote = async () => {
    try {
      const response = await updateOrder(order._id, { note });
      if (response?.success) {
        toast.success("Note updated successfully");
        setOrder(response.data);
        setIsEditingNote(false);
      }
    } catch (error) {
      toast.error("Failed to update note");
    }
  };

  const navigateToUserProfile = () => {
    if (order?.userId?._id) {
      navigate(`/users/user/${order.userId._id}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 p-2 sm:p-4">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-gray-800 rounded w-1/4 mb-6"></div>
            <div className="h-96 bg-gray-200 dark:bg-gray-800 rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 p-2 sm:p-4">
        <div className="max-w-[1500px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center"
          >
            <FiX className="mx-auto h-12 w-12 text-red-500 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Order Not Found
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              The requested order could not be found.
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-900 p-2 sm:p-4"
    >
      <div className="max-w-[1500px] mx-auto">
        {/* Header Section */}
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl shadow-lg mb-8 p-4 sm:p-6 text-white"
        >
          <div className="flex flex-col gap-1">
            {/* Title + Badge in one line */}
            <div className="flex items-center justify-between">
              <h1 className="text-lg sm:text-xl md:text-2xl font-bold">
                Order Details
              </h1>
              <StatusBadge
                status={order.status}
                className="text-xs sm:text-sm px-2 py-1 sm:px-3 sm:py-1.5"
              />
            </div>

            {/* Subtitle always under the title */}
            <p className="opacity-90 text-sm sm:text-base">
              Manage and view order information
            </p>
          </div>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-white dark:bg-gray-900 dark:border dark:border-gray-700 rounded-xl shadow-lg overflow-hidden mb-8"
        >
          {/* Order ID and Back Button */}
          <div className="border-b border-gray-200 dark:border-gray-700 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center mb-4 sm:mb-0">
              <motion.button
                whileHover={{ x: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(-1)}
                className="flex items-center px-4 py-2 mr-4 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                <FiArrowLeft className="mr-2" />
                Back
              </motion.button>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Order ID
                </p>
                <p className="text-lg font-mono font-semibold text-gray-900 dark:text-white">
                  #{order._id?.slice(-8).toUpperCase()}
                </p>
              </div>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Created: {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div className="p-2 sm:p-4 md:p-6 space-y-8">
            {/* Customer Information */}
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gray-50 dark:bg-gray-800/30 p-3 sm:p-5 rounded-xl border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                {/* Heading */}
                <h2 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 dark:text-white flex items-center">
                  <FiUser className="mr-2 text-blue-500 w-4 h-4 sm:w-5 sm:h-5" />
                  Customer Information
                </h2>

                {/* Button */}
                <motion.button
                  whileHover={{ y: -2 }}
                  onClick={navigateToUserProfile}
                  className="flex items-center 
      px-2.5 py-1.5 text-xs 
      sm:px-3 sm:py-2 sm:text-sm 
      md:px-4 md:py-2 md:text-base 
      rounded-lg transition-colors
      text-blue-600 bg-blue-50 hover:bg-blue-100 
      dark:text-blue-400 dark:bg-gray-800 dark:hover:bg-gray-700 
      disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!order?.userId?._id}
                >
                  View Profile
                  <FiExternalLink className="ml-1 w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </motion.button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Name */}
                <motion.div
                  whileHover={{
                    y: -3,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  onClick={navigateToUserProfile}
                  className="flex items-start space-x-3 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm transition-all 
               cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/30"
                >
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                    <FiUser className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Name
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {order.userId?.name || "Unknown"}
                    </p>
                  </div>
                </motion.div>

                {/* Email */}
                <motion.div
                  whileHover={{
                    y: -3,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  onClick={navigateToUserProfile}
                  className="flex items-start space-x-3 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm transition-all 
               cursor-pointer hover:bg-indigo-50 dark:hover:bg-indigo-900/30"
                >
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                    <FiMail className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Email
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {order.userId?.email || "N/A"}
                    </p>
                  </div>
                </motion.div>

                {/* Phone (not clickable) */}
                {order.user?.contactNo && (
                  <motion.div
                    whileHover={{
                      y: -3,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                    }}
                    className="flex items-start space-x-3 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm transition-all"
                  >
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                      <FiPhone className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Phone
                      </p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {order.user.contactNo}
                      </p>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.section>

            {/* Order Details */}
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-gray-50 dark:bg-gray-800/30 p-3 sm:p-5 rounded-xl border border-gray-200 dark:border-gray-700"
            >
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <FiFileText className="mr-2 text-purple-500" />
                Order Details
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.div
                  whileHover={{
                    y: -3,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                  }}
                  className="flex items-start space-x-3 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm transition-all"
                >
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                    <FiFileText className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Input File
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                      {order.inputFile?.name || "N/A"}
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{
                    y: -3,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                  }}
                  className="flex items-start space-x-3 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm transition-all"
                >
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                    <FiTag className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Label Count
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {order.labelCount}
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{
                    y: -3,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                  }}
                  className="flex items-start space-x-3 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm transition-all"
                >
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                    <FiDollarSign className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Amount
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      ${order.totalAmount?.toFixed(2)}
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{
                    y: -3,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                  }}
                  className="flex items-start space-x-3 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm transition-all"
                >
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-full">
                    <FiCalendar className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Created
                    </p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.section>

            {/* File Actions */}
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-gray-50 dark:bg-gray-800/30 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm"
            >
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-full mr-3">
                  <FiDownload className="h-5 w-5 text-green-600 dark:text-green-400" />
                </div>
                File Actions
              </h2>

              {/* Upload Output Section */}
              {order.status === "processing" && (
                <motion.div
                  whileHover={{
                    y: -2,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full rounded-2xl border-2 border-dashed border-green-400 dark:border-green-600 bg-green-50/70 dark:bg-green-900/20 flex flex-col items-center justify-center px-6 py-10 cursor-pointer transition-all hover:bg-green-100 dark:hover:bg-green-900 mb-5"
                  onClick={() =>
                    document.getElementById("outputUpload").click()
                  }
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (e.dataTransfer.files.length > 0) {
                      handleFileUpload({
                        target: { files: e.dataTransfer.files },
                      });
                    }
                  }}
                >
                  {uploading ? (
                    <div className="flex flex-col items-center gap-3">
                      {/* Loader */}
                      <div className="w-10 h-10 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                      <p className="text-sm font-medium text-green-700 dark:text-green-300">
                        Uploading file...
                      </p>
                    </div>
                  ) : (
                    <>
                      <FiUpload className="h-8 w-8 text-green-600 dark:text-green-400 mb-3" />
                      <p className="text-base font-medium text-green-700 dark:text-green-300">
                        Drop your file here or click to upload
                      </p>
                    </>
                  )}
                  <input
                    id="outputUpload"
                    type="file"
                    onChange={handleFileUpload}
                    className="hidden"
                    disabled={uploading}
                  />
                </motion.div>
              )}

              {/* Download Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                {/* Download Input */}
                <motion.button
                  whileHover={{
                    y: -4,
                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleDownloadInput}
                  className="flex-1 flex items-center justify-center px-4 py-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl hover:from-blue-600 hover:to-indigo-600 transition-all shadow-md min-w-[180px]"
                >
                  <FiDownload className="mr-2 flex-shrink-0" />
                  <span className="truncate">Download Input</span>
                </motion.button>

                {/* Download Output (if available) */}
                {order.outputFile && (
                  <motion.button
                    whileHover={{
                      y: -4,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                      transition: { duration: 0.2 },
                    }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleDownloadOutput}
                    className="flex-1 flex items-center justify-center px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all shadow-md min-w-[180px]"
                  >
                    <FiDownload className="mr-2 flex-shrink-0" />
                    <span className="truncate">Download Output</span>
                  </motion.button>
                )}
              </div>

              {/* Helper text */}
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-3 text-center">
                Upload the output file above, then download files below
              </p>
            </motion.section>

            {/* Notes Section */}
            {/* <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gray-50 dark:bg-gray-800/30 p-3 sm:p-5 rounded-xl border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
                  <FiEdit3 className="mr-2 text-amber-500" />
                  Notes
                </h2>
                {isEditingNote ? (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSaveNote}
                    className="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                  >
                    <FiSave className="mr-2" />
                    Save
                  </motion.button>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setIsEditingNote(true)}
                    className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    <FiEdit3 className="mr-2" />
                    Edit
                  </motion.button>
                )}
              </div>

              {isEditingNote ? (
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full p-4 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows="4"
                  placeholder="Add notes about this order..."
                />
              ) : (
                <div
                  onClick={() => setIsEditingNote(true)}
                  className="p-4 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg cursor-text min-h-[120px]"
                >
                  {note ? (
                    <p className="text-gray-900 dark:text-white whitespace-pre-wrap">
                      {note}
                    </p>
                  ) : (
                    <p className="text-gray-500 dark:text-gray-400">
                      Click to add notes about this order...
                    </p>
                  )}
                </div>
              )}
            </motion.section> */}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default OrderPage;
