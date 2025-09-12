// components/InfoCards.js
import { motion } from "framer-motion";
import { Zap, Shield, CheckSquare, HelpCircle } from "lucide-react";
import Link from "next/link";

export default function InfoCards() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="bg-white rounded-2xl shadow-lg border border-slate-100 p-5"
      >
        <h3 className="font-semibold text-slate-800 mb-4">Process Overview</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Download Template</span>
            <div className="w-4 h-4 rounded-full bg-indigo-600 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Fill in Your Data</span>
            <div className="w-4 h-4 rounded-full bg-indigo-600 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Upload CSV</span>
            <div className="w-4 h-4 rounded-full bg-indigo-600 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Wait 1 Hour</span>
            <div className="w-4 h-4 rounded-full bg-indigo-200 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">Download Labels</span>
            <div className="w-4 h-4 rounded-full bg-indigo-200 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-2xl shadow-lg border border-indigo-100 p-5"
      >
        <h3 className="font-semibold text-slate-800 mb-4">
          Why Choose LabelsBank?
        </h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <Zap size={18} className="text-indigo-600 mt-0.5 flex-shrink-0" />
            <span className="text-sm text-slate-700">
              Lightning-fast processing
            </span>
          </div>
          <div className="flex items-start gap-3">
            <Shield
              size={18}
              className="text-indigo-600 mt-0.5 flex-shrink-0"
            />
            <span className="text-sm text-slate-700">Secure and reliable</span>
          </div>
          <div className="flex items-start gap-3">
            <CheckSquare
              size={18}
              className="text-indigo-600 mt-0.5 flex-shrink-0"
            />
            <span className="text-sm text-slate-700">
              Industry-standard UPC labels
            </span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="bg-white rounded-2xl shadow-lg border border-slate-100 p-5"
      >
        <h3 className="font-semibold text-slate-800 mb-4">Need Help?</h3>
        <p className="text-slate-600 text-sm mb-4">
          Our support team is here to assist you with any questions.
        </p>
        <Link href="/#contact">
          <motion.button
            whileHover={{
              backgroundColor: "#f8fafc",
              transition: { duration: 0.2 },
            }}
            className="w-full py-2.5 border border-slate-200 text-slate-700 rounded-lg text-sm font-medium flex items-center justify-center gap-2 hover:border-indigo-300 hover:text-indigo-600 transition-colors cursor-pointer"
          >
            <HelpCircle size={16} />
            Contact Support
          </motion.button>
        </Link>
      </motion.div>
    </>
  );
}
