import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiX, FiDownload, FiUpload, FiUser, FiMail, FiPhone } from "react-icons/fi";
import { updateOrder,  uploadOutputFile, downloadInputFile } from "../../../Apis/orderApis";
import toast from "react-hot-toast";

const OrderModal = ({ order, onClose, onUpdate }) => {
  const [uploading, setUploading] = useState(false);
  const [note, setNote] = useState(order.note || '');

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
      }
    } catch (error) {
      toast.error('Failed to update note');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            Order Details - #{order._id.slice(-8)}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          >
            <FiX className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Customer Information */}
          <div>
            <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              Customer Information
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center">
                <FiUser className="h-5 w-5 text-gray-400 mr-3" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Name</p>
                  <p className="text-gray-900 dark:text-white">{order.userId?.name}</p>
                </div>
              </div>
              <div className="flex items-center">
                <FiMail className="h-5 w-5 text-gray-400 mr-3" />
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                  <p className="text-gray-900 dark:text-white">{order.userId?.email}</p>
                </div>
              </div>
              {order.userId?.contactNo && (
                <div className="flex items-center">
                  <FiPhone className="h-5 w-5 text-gray-400 mr-3" />
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                    <p className="text-gray-900 dark:text-white">{order.userId.contactNo}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Information */}
          <div>
            <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              Order Information
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Status</p>
                <p className="text-gray-900 dark:text-white capitalize">{order.status}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Labels</p>
                <p className="text-gray-900 dark:text-white">{order.labelCount}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Amount</p>
                <p className="text-gray-900 dark:text-white">${order.totalAmount?.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">Created</p>
                <p className="text-gray-900 dark:text-white">
                  {new Date(order.createdAt).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* File Actions */}
          <div>
            <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              File Actions
            </h4>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={handleDownloadInput}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <FiDownload className="mr-2" />
                Download Input File
              </button>

              {order.status === 'processing' && (
                <label className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 cursor-pointer">
                  <FiUpload className="mr-2" />
                  {uploading ? 'Uploading...' : 'Upload Output File'}
                  <input
                    type="file"
                    onChange={handleFileUpload}
                    className="hidden"
                    disabled={uploading}
                  />
                </label>
              )}

              {order.outputFile && (
                <a
                  href={order.outputFile.url}
                  download
                  className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                >
                  <FiDownload className="mr-2" />
                  Download Output File
                </a>
              )}
            </div>
          </div>

          {/* Notes */}
          <div>
            <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
              Admin Notes
            </h4>
            <div className="space-y-2">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add notes about this order..."
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                rows={3}
              />
              <button
                onClick={handleSaveNote}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Save Note
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default OrderModal;