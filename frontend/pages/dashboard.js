import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import UploadSection from "@/components/dashboard/UploadSection";
import OrdersList from "@/components/dashboard/OrdersList";
import PaymentModal from "@/components/dashboard/PaymentModal";
import InfoCards from "@/components/dashboard/InfoCards";
import { getOrders, createOrder } from "@/apis/orderApi";
import { uploadFile } from "@/apis/fileApi";
import toast from "react-hot-toast";

export default function Dashboard() {
  const { userData } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [processingOrder, setProcessingOrder] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await getOrders();
      if (response?.success) {
        setOrders(response.data);
      }
    } catch (error) {
      toast.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (file) => {
    try {
      setProcessingOrder(true);

      const uploadResponse = await uploadFile(file);
      if (!uploadResponse?.success) {
        throw new Error("File upload failed");
      }

      const orderResponse = await createOrder({
        inputFile: uploadResponse.data,
      });

      if (orderResponse?.success) {
        setCurrentOrder(orderResponse.data);
        setShowPaymentModal(true);
        toast.success("File uploaded successfully! Proceed to payment.");
      }
    } catch (error) {
      toast.error(error.message || "Failed to process file");
    } finally {
      setProcessingOrder(false);
    }
  };

  const handlePaymentSuccess = () => {
    setShowPaymentModal(false);
    setCurrentOrder(null);
    fetchOrders(); // Refresh orders list
    toast.success("Payment successful! Your order is being processed.");
  };

  const handlePaymentCancel = () => {
    setShowPaymentModal(false);
    setCurrentOrder(null);
    toast("You can complete payment later from your orders list.");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 py-8">
      <div className="container mx-auto px-2 sm:px-2 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            Welcome back, {userData?.name}!
          </h1>
          <p className="text-slate-600">
            Upload your CSV files and manage your label orders
          </p>
        </motion.div>

        {/* Mobile Layout: Upload Section First */}
        <div className="lg:hidden space-y-8 mb-8">
          <UploadSection
            onFileUpload={handleFileUpload}
            isLoading={processingOrder}
          />
        </div>

        {/* Desktop Layout: Upload and Info Cards Side by Side */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-8 mb-8">
          {/* Upload Section - Takes 2/3 width on large screens */}
          <div className="lg:col-span-2">
            <UploadSection
              onFileUpload={handleFileUpload}
              isLoading={processingOrder}
            />
          </div>
          
          {/* Info Cards - Takes 1/3 width on large screens */}
          <div className="space-y-6">
            <InfoCards />
          </div>
        </div>

        {/* Orders List Section - Below Upload on Mobile, Below Both on Desktop */}
        <div className="mb-8">
          <OrdersList
            orders={orders}
            loading={loading}
            onRefresh={fetchOrders}
          />
        </div>

        {/* Info Cards Section - Only shown at bottom on Mobile */}
        <div className="lg:hidden">
          <InfoCards />
        </div>

        {/* Payment Modal for new orders */}
        {showPaymentModal && currentOrder && (
          <PaymentModal
            order={currentOrder}
            onSuccess={handlePaymentSuccess}
            onCancel={handlePaymentCancel}
          />
        )}
      </div>
    </div>
  );
}