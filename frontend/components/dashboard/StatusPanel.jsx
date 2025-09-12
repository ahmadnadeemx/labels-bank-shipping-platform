// components/dashboard/StatusPanel.js
import { motion } from "framer-motion";
import { Clock, CheckCircle, FileText, AlertCircle, Download } from "lucide-react";

export default function StatusPanel({ uploadStatus, fileData, onStartProcessing }) {
  const downloadLabels = () => {
    alert("Labels downloaded successfully!");
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-200/70 p-6 backdrop-blur-sm bg-white/80"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg shadow-sm">
          <Clock className="text-white" size={20} />
        </div>
        <h2 className="text-xl font-semibold text-gray-800">Processing Status</h2>
      </div>

      <div className="py-4">
        {uploadStatus === "idle" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8"
          >
            <div className="p-4 bg-gray-100 rounded-2xl inline-flex mb-4">
              <FileText className="text-gray-400" size={40} />
            </div>
            <h3 className="text-lg font-medium text-gray-600 mb-2">Awaiting File Upload</h3>
            <p className="text-gray-400">Upload your CSV file to begin the label generation process.</p>
          </motion.div>
        )}

        {uploadStatus === "uploaded" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-6"
          >
            <div className="p-4 bg-indigo-100 rounded-2xl inline-flex mb-4">
              <FileText className="text-indigo-600" size={40} />
            </div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">File Ready for Processing</h3>
            <p className="text-gray-600 mb-4">
              {fileData?.rows} rows detected in {fileData?.fileName}
            </p>
            <motion.button
              whileHover={{ 
                boxShadow: "0 6px 16px rgba(99, 102, 241, 0.3)",
                transition: { duration: 0.2 }
              }}
              onClick={onStartProcessing}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium shadow-sm"
            >
              Start Processing
            </motion.button>
          </motion.div>
        )}

        {uploadStatus === "processing" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-medium text-gray-800">Processing Your Labels</h3>
                <p className="text-gray-500">Your labels are being generated</p>
              </div>
              <div className="text-lg font-mono font-semibold text-indigo-600">01:00:00</div>
            </div>

            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden mb-6">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-600"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 60, ease: "linear" }}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-3 bg-indigo-50 rounded-xl">
                <div className="text-sm text-gray-600">Status</div>
                <div className="font-medium text-indigo-600">Processing</div>
              </div>
              <div className="p-3 bg-indigo-50 rounded-xl">
                <div className="text-sm text-gray-600">Rows</div>
                <div className="font-medium text-indigo-600">{fileData?.rows || 0}</div>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
              <div className="flex items-start gap-3">
                <Clock className="text-indigo-600 mt-0.5" size={18} />
                <p className="text-sm text-indigo-800">
                  Your labels will be ready in approximately 1 hour. You can leave this page and we'll notify you when they're ready.
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {uploadStatus === "ready" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-6"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="p-4 bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl inline-flex mb-4"
            >
              <CheckCircle className="text-green-600" size={40} />
            </motion.div>
            <h3 className="text-lg font-medium text-gray-800 mb-2">Labels Ready for Download!</h3>
            <p className="text-gray-600 mb-4">
              Your labels have been successfully generated.
            </p>
            <motion.button
              whileHover={{ 
                boxShadow: "0 6px 16px rgba(5, 150, 105, 0.3)",
                transition: { duration: 0.2 }
              }}
              onClick={downloadLabels}
              className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-medium shadow-sm flex items-center gap-2 mx-auto"
            >
              <Download size={18} />
              Download Labels
            </motion.button>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}