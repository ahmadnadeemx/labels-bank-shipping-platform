// components/StatusPanel.js
import { motion } from "framer-motion";
import { Clock, CheckCircle, FileText, AlertCircle } from "lucide-react";

export default function StatusPanel({ uploadStatus, fileData, onStartProcessing }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white rounded-xl shadow-sm border p-6"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-100 rounded-lg">
          <Clock className="text-blue-600" size={20} />
        </div>
        <h2 className="text-xl font-semibold text-slate-800">Processing Status</h2>
      </div>

      <div className="py-4">
        {uploadStatus === "idle" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8"
          >
            <div className="p-4 bg-slate-100 rounded-2xl inline-flex mb-4">
              <FileText className="text-slate-400" size={40} />
            </div>
            <h3 className="text-lg font-medium text-slate-600 mb-2">Awaiting File Upload</h3>
            <p className="text-slate-400">Upload your CSV file to begin the label generation process.</p>
          </motion.div>
        )}

        {uploadStatus === "uploaded" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-6"
          >
            <div className="p-4 bg-blue-100 rounded-2xl inline-flex mb-4">
              <FileText className="text-blue-600" size={40} />
            </div>
            <h3 className="text-lg font-medium text-slate-800 mb-2">File Ready for Processing</h3>
            <p className="text-slate-600 mb-4">
              {fileData?.rows} rows detected in {fileData?.fileName}
            </p>
            <motion.button
              whileHover={{ 
                boxShadow: "0 4px 12px rgba(79, 70, 229, 0.3)",
                transition: { duration: 0.2 }
              }}
              onClick={onStartProcessing}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium"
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
                <h3 className="text-lg font-medium text-slate-800">Processing Your Labels</h3>
                <p className="text-slate-500">Your labels are being generated</p>
              </div>
              <div className="text-lg font-mono font-semibold text-blue-600">01:00:00</div>
            </div>

            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mb-6">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-blue-600"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 60, ease: "linear" }}
              />
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="text-sm text-slate-600">Status</div>
                <div className="font-medium text-blue-600">Processing</div>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="text-sm text-slate-600">Rows</div>
                <div className="font-medium text-blue-600">{fileData?.rows || 0}</div>
              </div>
            </div>
            
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
              <div className="flex items-start gap-3">
                <Clock className="text-blue-600 mt-0.5" size={18} />
                <p className="text-sm text-blue-800">
                  Your labels will be ready in approximately 1 hour. You can leave this page and we'll notify you when they're ready.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}