import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FiDownload,
  FiUpload,
  FiEye,
  FiEdit,
  FiRefreshCw,
  FiSearch,
  FiFilter,
  FiDollarSign,
  FiFileText,
  FiUser,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiAlertCircle,
} from "react-icons/fi";
import Header from "../../compnents/Header/Header";
import OrderStats from "../../compnents/Orders/OrderStats";
import OrderTable from "../../compnents/Orders/OrderTable";
// import OrderFilter
import OrderModal from "../../compnents/Orders/OrderModal";
import { getAdminOrders, getOrderStats } from "../../../Apis/orderApis";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState({
    status: "all",
    search: "",
    page: 1,
    limit: 10,
  });
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    fetchOrders();
    fetchStats();
  }, [filters]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await getAdminOrders(filters);
      if (response?.success) {
        setOrders(response.data.docs || response.data);
        setPagination({
          page: response.data.page,
          totalPages: response.data.totalPages,
          total: response.data.totalDocs,
        });
      }
    } catch (error) {
      console.log(error);
      //   toast.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await getOrderStats();
      if (response?.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch stats:", error);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters, page: 1 }));
  };

  const handlePageChange = (page) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  const handleOrderSelect = (order) => {
    setSelectedOrder(order);
    setShowOrderModal(true);
  };

  const handleOrderUpdate = (updatedOrder) => {
    setOrders((prev) =>
      prev.map((order) =>
        order._id === updatedOrder._id ? updatedOrder : order
      )
    );
    setShowOrderModal(false);
    fetchStats(); // Refresh stats
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="p-2">
        <Header text="Order Management" />
      </div>

      <div className="p-4 md:p-6">
        {/* Statistics */}
        {stats && <OrderStats stats={stats} />}

        {/* Filters */}
        {/* <OrderFilters 
          filters={filters} 
          onChange={handleFilterChange}
          onRefresh={fetchOrders}
        /> */}

        {/* Orders Table */}
        <OrderTable
          orders={orders}
          loading={loading}
          pagination={pagination}
          onPageChange={handlePageChange}
          onOrderSelect={handleOrderSelect}
          onRefresh={fetchOrders}
        />

        {/* Order Detail Modal */}
        {showOrderModal && selectedOrder && (
          <OrderModal
            order={selectedOrder}
            onClose={() => setShowOrderModal(false)}
            onUpdate={handleOrderUpdate}
          />
        )}
      </div>
    </div>
  );
};

export default Orders;
