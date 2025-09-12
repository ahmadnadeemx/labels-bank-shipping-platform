// components/dashboard/SuccessModal.js
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle } from "lucide-react";

export default function SuccessModal({ isOpen, onClose, onStartProcessing }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-2xl p-6 max-w-md w-full shadow-xl border border-gray-200/70"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Upload Successful</h3>
              <button 
                onClick={onClose}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={18} className="text-gray-500" />
              </button>
            </div>
            
            <div className="text-center py-4">
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4"
              >
                <CheckCircle className="h-8 w-8 text-green-600" />
              </motion.div>
              
              <h3 className="text-lg font-medium text-gray-800 mb-2">File Uploaded Successfully!</h3>
              <p className="text-sm text-gray-500 mb-6">
                Your CSV file has been received. Your labels will be ready in approximately 1 hour.
              </p>
              
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ 
                    backgroundColor: "#f8fafc",
                    transition: { duration: 0.2 }
                  }}
                  className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-medium border border-gray-200"
                  onClick={onClose}
                >
                  Close
                </motion.button>
                <motion.button
                  whileHover={{ 
                    boxShadow: "0 6px 16px rgba(99, 102, 241, 0.3)",
                    transition: { duration: 0.2 }
                  }}
                  className="flex-1 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium shadow-sm"
                  onClick={() => {
                    onStartProcessing();
                    onClose();
                  }}
                >
                  Start Processing
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}