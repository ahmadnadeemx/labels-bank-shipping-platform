"use client";
import React from "react";
import { useAuth } from "@/context/AuthContext";
import { FaUser, FaUsers, FaClipboardList, FaSignOutAlt } from "react-icons/fa";
import Link from "next/link";

const Dashboard = () => {
  const { isLogin, userData, logout } = useAuth();

  if (!isLogin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-800 px-6">
        <h1 className="text-3xl font-bold mb-4">Access Denied</h1>
        <p className="mb-6">You need to login to access the dashboard.</p>
        <Link
          href="/login"
          className="px-6 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
        >
          Login
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 px-6 py-10">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-10">
        <h1 className="text-4xl font-bold mb-2 text-blue-500">
          Welcome, {userData?.name}!
        </h1>
        <p className="text-gray-600">
          Here's an overview of your account and activities.
        </p>
      </div>

      {/* Dashboard Cards */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300 flex flex-col items-center text-center">
          <FaUser className="text-blue-500 text-4xl mb-4" />
          <h2 className="text-xl font-semibold mb-2">Profile</h2>
          <p className="text-gray-600 mb-4">
            Update personal details, password, and profile settings.
          </p>
          <Link
            href="/profile"
            className="blue_btn min-w-[120px]"
          >
            Manage Profile
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300 flex flex-col items-center text-center">
          <FaUsers className="text-green-500 text-4xl mb-4" />
          <h2 className="text-xl font-semibold mb-2">User Management</h2>
          <p className="text-gray-600 mb-4">
            View all registered users and manage roles (admin only).
          </p>
          <Link
            href="/admin/users"
            className="green_btn min-w-[120px]"
          >
            Manage Users
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300 flex flex-col items-center text-center">
          <FaClipboardList className="text-purple-500 text-4xl mb-4" />
          <h2 className="text-xl font-semibold mb-2">My Orders</h2>
          <p className="text-gray-600 mb-4">
            View your order history and track current activities.
          </p>
          <Link
            href="/orders"
            className="purple_btn min-w-[120px]"
          >
            View Orders
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-xl transition duration-300 flex flex-col items-center text-center">
          <FaSignOutAlt className="text-red-500 text-4xl mb-4" />
          <h2 className="text-xl font-semibold mb-2">Logout</h2>
          <p className="text-gray-600 mb-4">
            Securely log out from your account and protect your data.
          </p>
          <button
            onClick={logout}
            className="red_btn min-w-[120px]"
          >
            Logout
          </button>
        </div>
      </div>

      {/* User Info Panel */}
      <div className="max-w-6xl mx-auto mt-12 bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4 text-blue-600">
          Account Information
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <p className="font-semibold">Name:</p>
            <p>{userData?.name}</p>
          </div>
          <div>
            <p className="font-semibold">Email:</p>
            <p>{userData?.email}</p>
          </div>
          <div>
            <p className="font-semibold">Role:</p>
            <p>{userData?.role || "User"}</p>
          </div>
          <div>
            <p className="font-semibold">Joined:</p>
            <p>{new Date(userData?.createdAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
