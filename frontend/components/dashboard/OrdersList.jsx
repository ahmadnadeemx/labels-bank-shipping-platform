import { useState } from "react";
import { motion } from "framer-motion";
import { 
  FileText, 
  Download, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  RefreshCw,
  Loader2,
  CreditCard
} from "lucide-react";
import { formatDate, formatTime } from "@/utils/dateUtils";
import PaymentModal from "./PaymentModal";

const StatusBadge = ({ status }) => {
  const statusConfig = {
    pending: {
      icon: Clock,
      color: "text-yellow-600 bg-yellow-100",
      label: "Pending Payment"
    },
    processing: {
      icon: Loader2,
      color: "text-blue-600 bg-blue-100",
      label: "Processing"
    },
    completed: {
      icon: CheckCircle,
      color: "text-green-600 bg-green-100",
      label: "Completed"
    },
    failed: {
      icon: AlertCircle,
      color: "text-red-600 bg-red-100",
      label: "Failed"
    }
  };

  const config = statusConfig[status] || statusConfig.pending;
  const Icon = config.icon;

  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${config.color}`}>
      <Icon size={14} />
      {config.label}
    </span>
  );
};

export default function OrdersList({ orders, loading, onRefresh }) {
  const [refreshing, setRefreshing] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const handleRefresh = async () => {
    setRefreshing(true);
    await onRefresh();
    setRefreshing(false);
  };

  const handlePayNow = (order) => {
    setSelectedOrder(order);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = () => {
    setShowPaymentModal(false);
    setSelectedOrder(null);
    onRefresh(); // Refresh orders list
  };

  const handlePaymentCancel = () => {
    setShowPaymentModal(false);
    setSelectedOrder(null);
  };

  const downloadFile = (file, filename) => {
    const link = document.createElement("a");
    link.href = file.url;
    link.download = filename || file.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="animate-spin text-indigo-500" size={32} />
        </div>
      </div>
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg">
              <FileText className="text-white" size={20} />
            </div>
            <h2 className="text-xl font-semibold text-slate-800">
              Your Orders
            </h2>
          </div>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="p-2 text-slate-600 hover:text-indigo-600 transition-colors disabled:opacity-50"
          >
            <RefreshCw size={20} className={refreshing ? "animate-spin" : ""} />
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="mx-auto text-slate-300 mb-4" size={48} />
            <p className="text-slate-500">No orders yet</p>
            <p className="text-sm text-slate-400 mt-1">
              Upload a file to create your first order
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <FileText className="text-indigo-500" size={18} />
                    <span className="font-medium text-slate-800">
                      {order.inputFile?.name || "Order"}
                    </span>
                  </div>
                  <StatusBadge status={order.status} />
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm text-slate-600 mb-4">
                  <div>
                    <span className="font-medium">Created:</span>
                    <br />
                    {formatDate(order.createdAt)} at {formatTime(order.createdAt)}
                  </div>
                  <div>
                    <span className="font-medium">Labels:</span>
                    <br />
                    {order.labelCount || "Calculating..."}
                  </div>
                </div>

                {order.totalAmount > 0 && (
                  <div className="mb-4 p-3 bg-indigo-50 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-indigo-700">Total Amount:</span>
                      <span className="text-xl font-bold text-indigo-600">
                        ${order.totalAmount.toFixed(2)}
                      </span>
                    </div>
                    {order.labelCount > 0 && (
                      <p className="text-xs text-indigo-500 mt-1">
                        {order.labelCount} labels × $3.00 each
                      </p>
                    )}
                  </div>
                )}

                <div className="flex gap-2 flex-wrap">
                  <button
                    onClick={() => downloadFile(order.inputFile, `input_${order.inputFile?.name}`)}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 border border-slate-300 rounded-md hover:bg-slate-50 transition-colors"
                  >
                    <Download size={14} />
                    Input File
                  </button>
                  
                  {order.status === "completed" && order.outputFile && (
                    <button
                      onClick={() => downloadFile(order.outputFile, `labels_${order.outputFile?.name}`)}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-white bg-indigo-600 rounded-md hover:bg-indigo-700 transition-colors"
                    >
                      <Download size={14} />
                      Download Labels
                    </button>
                  )}
                  
                  {order.status === "pending" && (
                    <button
                      onClick={() => handlePayNow(order)}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-white bg-green-600 rounded-md hover:bg-green-700 transition-colors"
                    >
                      <CreditCard size={14} />
                      Pay Now
                    </button>
                  )}
                </div>

                {order.note && (
                  <div className="mt-3 p-3 bg-blue-50 rounded-md">
                    <p className="text-sm text-blue-700">{order.note}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Payment Modal for pending orders */}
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