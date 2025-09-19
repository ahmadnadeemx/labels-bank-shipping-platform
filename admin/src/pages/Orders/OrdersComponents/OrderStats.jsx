import React from "react";
import { motion } from "framer-motion";
import { 
  FiDollarSign, 
  FiFileText, 
  FiCheckCircle, 
  FiClock,
  FiAlertCircle
} from "react-icons/fi";

const StatCard = ({ icon: Icon, label, value, color, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className={`bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 ${color} relative overflow-hidden`}
    whileHover={{ y: -5, transition: { duration: 0.2 } }}
  >
    <div className="flex items-center">
      <div className={`p-3 rounded-full bg-opacity-20 ${color.split(' ')[0]}`}>
        <Icon className="text-2xl" />
      </div>
      <div className="ml-4">
        <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
          {label}
        </p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white">
          {value}
        </p>
      </div>
    </div>
    
    {/* Decorative elements */}
    <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full bg-current opacity-5"></div>
    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-current opacity-20"></div>
  </motion.div>
);

const OrderStats = ({ stats }) => {
  return (
    <motion.div 
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-6"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            delayChildren: 0.2,
            staggerChildren: 0.1
          }
        }
      }}
      initial="hidden"
      animate="visible"
    >
      <StatCard
        icon={FiFileText}
        label="Total Orders"
        value={stats.total}
        color="border-l-4 border-blue-500 text-blue-500"
        delay={0.1}
      />
      <StatCard
        icon={FiClock}
        label="Pending"
        value={stats.pending}
        color="border-l-4 border-yellow-500 text-yellow-500"
        delay={0.2}
      />
      <StatCard
        icon={FiAlertCircle}
        label="Processing"
        value={stats.processing}
        color="border-l-4 border-orange-500 text-orange-500"
        delay={0.3}
      />
      <StatCard
        icon={FiCheckCircle}
        label="Completed"
        value={stats.completed}
        color="border-l-4 border-green-500 text-green-500"
        delay={0.4}
      />
      <StatCard
        icon={FiDollarSign}
        label="Total Revenue"
        value={`$${stats.totalRevenue?.toFixed(2) || '0.00'}`}
        color="border-l-4 border-purple-500 text-purple-500"
        delay={0.5}
      />
    </motion.div>
  );
};

export default OrderStats;