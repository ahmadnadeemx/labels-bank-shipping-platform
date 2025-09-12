// components/dashboard/InfoCards.js
import { motion } from "framer-motion";
import { Zap, Shield, CheckSquare, HelpCircle, FileStack, Clock, DownloadCloud, Download } from "lucide-react";

export default function InfoCards() {
  return (
    <>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-white rounded-2xl shadow-sm border border-gray-200/70 p-5 backdrop-blur-sm bg-white/80"
      >
        <h3 className="font-semibold text-gray-800 mb-4">Process Overview</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-gray-50/50 rounded-lg">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <DownloadCloud size={16} className="text-indigo-600" />
            </div>
            <span className="text-sm text-gray-700">Download Template</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50/50 rounded-lg">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <FileStack size={16} className="text-indigo-600" />
            </div>
            <span className="text-sm text-gray-700">Fill in Your Data</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50/50 rounded-lg">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <UploadCloud size={16} className="text-indigo-600" />
            </div>
            <span className="text-sm text-gray-700">Upload CSV</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50/50 rounded-lg">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <Clock size={16} className="text-indigo-600" />
            </div>
            <span className="text-sm text-gray-700">Wait 1 Hour</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50/50 rounded-lg">
            <div className="p-2 bg-indigo-100 rounded-lg">
              <Download size={16} className="text-indigo-600" />
            </div>
            <span className="text-sm text-gray-700">Download Labels</span>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl shadow-sm border border-indigo-100/50 p-5"
      >
        <h3 className="font-semibold text-gray-800 mb-4">Why Choose LabelsBank?</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Zap size={18} className="text-indigo-600 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-gray-700">Lightning-fast processing with 99.9% uptime</span>
          </div>
          <div className="flex items-start gap-3">
            <Shield size={18} className="text-indigo-600 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-gray-700">Bank-level security for your data</span>
          </div>
          <div className="flex items-start gap-3">
            <CheckSquare size={18} className="text-indigo-600 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-gray-700">Industry-compliant UPC labels</span>
          </div>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="bg-white rounded-2xl shadow-sm border border-gray-200/70 p-5 backdrop-blur-sm bg-white/80"
      >
        <h3 className="font-semibold text-gray-800 mb-4">Need Help?</h3>
        <p className="text-gray-600 text-sm mb-4">Our support team is here to assist you with any questions.</p>
        <motion.button
          whileHover={{ 
            backgroundColor: "#f8fafc",
            transition: { duration: 0.2 }
          }}
          className="w-full py-2.5 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium flex items-center justify-center gap-2 hover:border-indigo-200 hover:text-indigo-700 transition-colors"
        >
          <HelpCircle size={16} />
          Contact Support
        </motion.button>
      </motion.div>
    </>
  );
}

// Helper component for the upload cloud icon
function UploadCloud({ size, className }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path>
      <path d="M12 12v9"></path>
      <path d="m16 16-4-4-4 4"></path>
    </svg>
  );
}