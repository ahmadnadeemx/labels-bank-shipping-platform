import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  FiSave
} from "react-icons/fi";
import { updateOrder, uploadOutputFile, downloadInputFile } from "../../../../Apis/orderApis";
import toast from "react-hot-toast";

const OrderModal = ({ order, onClose, onUpdate }) => {
  const [uploading, setUploading] = useState(false);
  const [note, setNote] = useState(order.note || '');
  const [isEditingNote, setIsEditingNote] = useState(false);

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('outputFile', file);

      const response = await uploadOutputFile(order._id, formData);
      if (response?.success) {
        toast.success('Output file uploaded successfully');
        onUpdate(response.data);
      }
    } catch (error) {
      toast.error('Failed to upload file');
    } finally {
      setUploading(false);
    }
  };

  const handleDownloadInput = async () => {
    try {
      await downloadInputFile(order._id);
      toast.success('Download started successfully');
    } catch (error) {
      toast.error('Failed to download file');
    }
  };

  const handleSaveNote = async () => {
    try {
      const response = await updateOrder(order._id, { note });
      if (response?.success) {
        toast.success('Note updated successfully');
        onUpdate(response.data);
        setIsEditingNote(false);
      }
    } catch (error) {
      toast.error('Failed to update note');
    }
  };

  const StatusBadge = ({ status }) => {
    const statusConfig = {
      pending: {
        icon: FiClock,
        color: "bg-gradient-to-r from-amber-400 to-orange-500",
        text: "Pending Payment"
      },
      processing: {
        icon: FiAlertCircle,
        color: "bg-gradient-to-r from-orange-400 to-red-500",
        text: "Processing"
      },
      completed: {
        icon: FiCheckCircle,
        color: "bg-gradient-to-r from-green-500 to-emerald-500",
        text: "Completed"
      }
    };

    const config = statusConfig[status] || statusConfig.pending;
    const Icon = config.icon;

    return (
      <motion.span 
        whileHover={{ scale: 1.05 }}
        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-white ${config.color}`}
      >
        <Icon className="mr-1 h-3 w-3" />
        {config.text}
      </motion.span>
    );
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-2 md:p-4 z-50"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-950 rounded-xl shadow-2xl border border-gray-200 dark:border-cyan-500/20 w-full max-w-4xl max-h-[90vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 md:p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-cyan-400">
                Order Details
              </h3>
              <p className="text-sm text-gray-500 dark:text-cyan-500/70 mt-1">
                #{order._id.slice(-8).toUpperCase()}
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white"
            >
              <FiX className="h-5 w-5 md:h-6 md:w-6" />
            </motion.button>
          </div>

          <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
            <div className="p-4 md:p-6 space-y-6">
              {/* Customer Information */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gradient-to-br from-cyan-50/50 to-blue-50/50 dark:from-cyan-900/20 dark:to-blue-900/20 p-4 md:p-5 rounded-xl border border-cyan-100 dark:border-cyan-800/30"
              >
                <h4 className="text-lg font-semibold text-gray-900 dark:text-cyan-400 mb-4 flex items-center">
                  <FiUser className="mr-2 text-cyan-600 dark:text-cyan-400" />
                  Customer Information
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="flex items-start space-x-3 p-3 bg-white dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div className="p-2 bg-cyan-100 dark:bg-cyan-900/30 rounded-full">
                      <FiUser className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Name</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{order.user?.name || 'Unknown'}</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 p-3 bg-white dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
                    <div className="p-2 bg-cyan-100 dark:bg-cyan-900/30 rounded-full">
                      <FiMail className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Email</p>
                      <p className="text-sm font-medium text-gray-900 dark:text-white break-all whitespace-nowrap">{order.user?.email || 'N/A'}</p>
                    </div>
                  </div>

                  {order.user?.contactNo && (
                    <div className="flex items-start space-x-3 p-3 bg-white dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
                      <div className="p-2 bg-cyan-100 dark:bg-cyan-900/30 rounded-full">
                        <FiPhone className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Phone</p>
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{order.user.contactNo}</p>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>


              {/* File Actions */}
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-green-50/50 to-emerald-50/50 dark:from-green-900/20 dark:to-emerald-900/20 p-4 md:p-5 rounded-xl border border-green-100 dark:border-green-800/30"
              >
                <h4 className="text-lg font-semibold text-gray-900 dark:text-green-400 mb-4 flex items-center">
                  <FiDownload className="mr-2 text-green-600 dark:text-green-400" />
                  File Actions
                </h4>
                <div className="flex flex-wrap gap-3">
                  <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleDownloadInput}
                    className="flex items-center px-4 py-2 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-xl hover:from-cyan-600 hover:to-teal-600 transition-all shadow-md"
                  >
                    <FiDownload className="mr-2" />
                    Download Input
                  </motion.button>

                  {order.status === 'processing' && (
                    <motion.label
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all shadow-md cursor-pointer"
                    >
                      <FiUpload className="mr-2" />
                      {uploading ? 'Uploading...' : 'Upload Output'}
                      <input
                        type="file"
                        onChange={handleFileUpload}
                        className="hidden"
                        disabled={uploading}
                      />
                    </motion.label>
                  )}

                  {order.outputFile && (
                    <motion.a
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      href={order.outputFile.url}
                      download
                      className="flex items-center px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all shadow-md"
                    >
                      <FiDownload className="mr-2" />
                      Download Output
                    </motion.a>
                  )}
                </div>
              </motion.div>

              {/* Notes */}
              {/* <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-br from-amber-50/50 to-orange-50/50 dark:from-amber-900/20 dark:to-orange-900/20 p-4 md:p-5 rounded-xl border border-amber-100 dark:border-amber-800/30"
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-amber-400 flex items-center">
                    <FiEdit3 className="mr-2 text-amber-600 dark:text-amber-400" />
                    Admin Notes
                  </h4>
                  {isEditingNote && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      onClick={handleSaveNote}
                      className="flex items-center px-3 py-1 bg-gradient-to-r from-cyan-500 to-teal-500 text-white text-sm rounded-lg hover:from-cyan-600 hover:to-teal-600 transition-all"
                    >
                      <FiSave className="mr-1" />
                      Save
                    </motion.button>
                  )}
                </div>
                
                <div className="space-y-3">
                  {!isEditingNote ? (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onClick={() => setIsEditingNote(true)}
                      className="p-4 bg-white dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700 cursor-pointer hover:border-cyan-300 dark:hover:border-cyan-600 transition-colors min-h-[100px]"
                    >
                      {note ? (
                        <p className="text-gray-900 dark:text-white whitespace-pre-wrap">{note}</p>
                      ) : (
                        <p className="text-gray-400 dark:text-gray-500 italic">Click to add notes about this order...</p>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <textarea
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Add notes about this order..."
                        className="w-full p-4 border border-cyan-300 dark:border-cyan-600 rounded-lg resize-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent dark:bg-gray-800 dark:text-white transition-colors"
                        rows={4}
                        autoFocus
                      />
                      <div className="flex justify-end space-x-2 mt-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setIsEditingNote(false)}
                          className="px-3 py-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                        >
                          Cancel
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleSaveNote}
                          className="px-3 py-1 bg-gradient-to-r from-cyan-500 to-teal-500 text-white rounded-lg hover:from-cyan-600 hover:to-teal-600 transition-all"
                        >
                          Save Note
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div> */}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default OrderModal;