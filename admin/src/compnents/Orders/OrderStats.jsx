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
    className={`bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border-l-4 ${color}`}
  >
    <div className="flex items-center">
      <div className="p-3 rounded-full bg-opacity-20 bg-current">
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
  </motion.div>
);

const OrderStats = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
      <StatCard
        icon={FiFileText}
        label="Total Orders"
        value={stats.total}
        color="border-blue-500"
        delay={0.1}
      />
      <StatCard
        icon={FiClock}
        label="Pending"
        value={stats.pending}
        color="border-yellow-500"
        delay={0.2}
      />
      <StatCard
        icon={FiAlertCircle}
        label="Processing"
        value={stats.processing}
        color="border-orange-500"
        delay={0.3}
      />
      <StatCard
        icon={FiCheckCircle}
        label="Completed"
        value={stats.completed}
        color="border-green-500"
        delay={0.4}
      />
      <StatCard
        icon={FiDollarSign}
        label="Total Revenue"
        value={`$${stats.totalRevenue?.toFixed(2) || '0.00'}`}
        color="border-purple-500"
        delay={0.5}
      />
    </div>
  );
};

export default OrderStats;