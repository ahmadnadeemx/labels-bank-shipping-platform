import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  Download,
  Clock,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Loader2,
  CreditCard,
  ChevronDown,
  ChevronUp,
  Calendar,
  Package,
  DollarSign,
  FileDown,
} from "lucide-react";
import { formatDate, formatTime } from "@/utils/dateUtils";
import PaymentModal from "./PaymentModal";
import useScreenSize from "@/hooks/useScreenSize";
import { useAuth } from "@/context/AuthContext";

const StatusBadge = ({ status }) => {
  const { width, height } = useScreenSize();

  console.log("width : ", width);

  const statusConfig = {
    pending: {
      icon: Clock,
      color: "text-amber-600 bg-amber-100 border border-amber-200",
      label: width > 800 ? "Pending Payment" : "Pending",
      shortLabel: width > 800 ? "Pending Payment" : "Pending",
    },
    processing: {
      icon: Loader2,
      color: "text-blue-600 bg-blue-100 border border-blue-200",
      label: "Processing",
      shortLabel: "Processing",
      animate: "animate-spin",
    },
    completed: {
      icon: CheckCircle,
      color: "text-emerald-600 bg-emerald-100 border border-emerald-200",
      label: "Completed",
      shortLabel: "Done",
    },
    failed: {
      icon: AlertCircle,
      color: "text-rose-600 bg-rose-100 border border-rose-200",
      label: "Failed",
      shortLabel: "Failed",
    },
  };

  const config = statusConfig[status] || statusConfig.pending;
  const Icon = config.icon;

  return (
    <>
      {/* Full badge for desktop */}
      <span
        className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${config.color}`}
      >
        <Icon size={14} className={config.animate || ""} />
        {config.label}
      </span>

      {/* Compact badge for mobile */}
      <span
        className={`sm:hidden inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${config.color}`}
      >
        <Icon size={12} className={config.animate || ""} />
        {config.shortLabel}
      </span>
    </>
  );
};

const OrderCard = ({ order, onPayNow }) => {
  const [expanded, setExpanded] = useState(false);

  const downloadFile = (file, filename) => {
    const link = document.createElement("a");
    link.href = file.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Truncate long file names for mobile
  const truncateFileName = (name, maxLength = 20) => {
    if (!name) return "Shipping Labels Order";
    if (name.length <= maxLength) return name;
    return name.substring(0, maxLength) + "...";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-all duration-300"
    >
      {/* Order Header - Optimized for mobile */}
      <div
        className="p-3 sm:p-4 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className="p-2 bg-indigo-100 rounded-lg flex-shrink-0">
              <FileText className="text-indigo-600" size={18} />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-medium text-slate-800 text-sm sm:text-base truncate">
                Order # {order._id ? order._id.slice(-8) : "--------"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 flex items-center gap-1 mt-1 flex-wrap">
                <Calendar size={12} className="flex-shrink-0" />
                <span className="whitespace-nowrap">
                  {formatDate(order.createdAt)} at {formatTime(order.createdAt)}
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <StatusBadge status={order.status} />
            <ChevronDown
              size={18}
              className={`text-slate-400 hidden sm:block transform transition-transform duration-300 ${
                expanded ? "rotate-180" : "rotate-0"
              }`}
            />
          </div>
        </div>
      </div>

      {order.status === "processing" && (
        <div
          className={`mt-4 p-3 bg-amber-50 rounded-t-none border border-amber-100`}
        >
          <p className="text-sm text-amber-800">
            Your order is being processed manually. It usually takes about{" "}
            <span className="font-medium">1–1.5 hours</span>. You’ll receive an
            email once it’s ready — no need to wait here.
          </p>
        </div>
      )}

      {/* Expanded Content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 border-t border-slate-100">
              {/* Order Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 my-4">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
                  <div className="p-2 bg-indigo-100 rounded-md flex-shrink-0">
                    <Package size={16} className="text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-600">Label Count</p>
                    <p className="font-semibold text-slate-800">
                      {order.labelCount || "Calculating..."}
                    </p>
                  </div>
                </div>

                {order.totalAmount > 0 && (
                  <div className="flex items-center gap-3 p-3 bg-indigo-50 rounded-lg">
                    <div className="p-2 bg-indigo-100 rounded-md flex-shrink-0">
                      <DollarSign size={16} className="text-indigo-600" />
                    </div>
                    <div>
                      <p className="text-sm text-indigo-700">Total Amount</p>
                      <p className="font-bold text-indigo-800 text-lg">
                        ${order.totalAmount.toFixed(2)}
                      </p>
                      {order.labelCount > 0 && (
                        <p className="text-xs text-indigo-500">
                          {order.labelCount} labels × $3.00 each
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons - Now visible on both mobile and desktop */}
              <div className="flex flex-wrap gap-2 mt-4 overflow-x-auto pb-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    downloadFile(
                      order.inputFile,
                      `input_${order.inputFile?.name}`
                    );
                  }}
                  className="flex items-center gap-2 px-3 py-2 text-xs sm:text-sm text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors shadow-sm cursor-pointer flex-shrink-0 whitespace-nowrap"
                >
                  <FileDown size={14} className="flex-shrink-0" />
                  <span>Input File</span>
                </button>

                {order.status === "completed" && order.outputFile && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      downloadFile(
                        order.outputFile,
                        `labels_${order.outputFile?.name}`
                      );
                    }}
                    className="flex items-center gap-2 px-3 py-2 text-xs sm:text-sm text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer flex-shrink-0 whitespace-nowrap"
                  >
                    <Download size={14} className="flex-shrink-0" />
                    <span>Download Labels</span>
                  </button>
                )}

                {order.status === "pending" && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onPayNow(order);
                    }}
                    className="flex items-center gap-2 px-3 py-2 text-xs sm:text-sm text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors shadow-sm cursor-pointer flex-shrink-0 whitespace-nowrap"
                  >
                    <CreditCard size={14} className="flex-shrink-0" />
                    <span>Pay Now</span>
                  </button>
                )}
              </div>

              {/* Notes */}
              {order.note && (
                <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
                  <p className="text-sm text-blue-800">{order.note}</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default function OrdersList({ orders, loading, onRefresh }) {
  const [refreshing, setRefreshing] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const { isLogin } = useAuth();

  const handleRefresh = async () => {
    setRefreshing(true);
    await onRefresh();
    setRefreshing(false);
  };

  useEffect(() => {
    if (isLogin) {
      handleRefresh();
    }
  }, [isLogin]);

  const handlePayNow = (order) => {
    setSelectedOrder(order);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = () => {
    setShowPaymentModal(false);
    setSelectedOrder(null);
    onRefresh();
  };

  const handlePaymentCancel = () => {
    setShowPaymentModal(false);
    setSelectedOrder(null);
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-lg border border-slate-100 p-3 sm:p-6"
      >
        <div className="flex items-center justify-center py-12">
          <Loader2 className="animate-spin text-indigo-500 mr-3" size={32} />
          <span className="text-slate-600">Loading your orders...</span>
        </div>
      </motion.div>
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white rounded-2xl shadow-lg border border-slate-100 p-3 sm:p-6"
      >
        {/* Header */}
        <div className="flex flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg">
              <FileText className="text-white" size={20} />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-slate-800">
                Your Orders
              </h2>
              <p className="text-sm text-slate-500">
                {orders.length} order{orders.length !== 1 ? "s" : ""} found
              </p>
            </div>
          </div>

          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 sm:bg-slate-100 rounded-lg sm:hover:bg-slate-200 transition-colors disabled:opacity-50 cursor-pointer self-start sm:self-auto"
          >
            <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>

        {/* Orders List */}
        {orders.length === 0 ? (
          <div className="text-center py-12 px-4">
            <div className="mx-auto bg-indigo-100 p-4 rounded-full w-max mb-4">
              <FileText className="text-indigo-500" size={40} />
            </div>
            <h3 className="text-lg font-medium text-slate-800 mb-2">
              No orders yet
            </h3>
            <p className="text-slate-500 max-w-md mx-auto">
              Upload a CSV file to create your first shipping labels order
            </p>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4">
            <AnimatePresence>
              {orders.map((order) => (
                <OrderCard
                  key={order._id}
                  order={order}
                  onPayNow={handlePayNow}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </motion.div>

      {/* Payment Modal */}
      {showPaymentModal && selectedOrder && (
        <PaymentModal
          order={selectedOrder}
          onSuccess={handlePaymentSuccess}
          onCancel={handlePaymentCancel}
        />
      )}
    </>
  );
}
