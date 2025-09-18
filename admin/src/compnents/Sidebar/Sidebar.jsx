import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { IoMenu, IoClose, IoHome, IoSunny, IoMoon } from "react-icons/io5";
import { PiSignInBold, PiUsersBold } from "react-icons/pi";
import { FaShoppingCart, FaSignOutAlt, FaSyncAlt, FaUserFriends } from "react-icons/fa";
import { MdLogout } from "react-icons/md";
import { useAuth } from "../../../context/AuthContext";
import { useDataReload } from "../../../context/DataReloadContext";
import UserInfoSideBar from "./UserInfoSideBar";
import { motion } from "framer-motion";

const Sidebar = () => {
  const { isLogin, logout } = useAuth();
  const { loading, reloadData } = useDataReload();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedMode = localStorage.getItem("isDarkMode");
    return savedMode !== null ? savedMode === "true" : true;
  });
  const location = useLocation();

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const handleLinkClick = () => {
    setIsSidebarOpen(false);
  };

  const handleReloadData = () => {
    reloadData();
  };

  useEffect(() => {
    localStorage.setItem("isDarkMode", isDarkMode);
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  const menuItems = [
    {
      name: "Dashboard",
      icon: <IoHome className="w-5 h-5 text-gray-500 dark:text-cyan-400/70" />,
      link: "/",
    },
    {
      name: "Users",
      icon: (
        <FaUserFriends className="w-5 h-5 text-gray-500 dark:text-cyan-400/70" />
      ),
      link: "/users",
    },
    {
      name: "Orders",
      icon: (
        <FaShoppingCart className="w-5 h-5 text-gray-500 dark:text-cyan-400/70" />
      ),
      link: "/orders",
    },
  ];

  return (
    <div className="relative">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-2 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-cyan-500/20 shadow-sm h-[50px]">
        <h1 className="text-xl font-bold text-gray-900 dark:text-cyan-400">
          Labels Bank
        </h1>
        <button
          onClick={toggleSidebar}
          aria-controls="default-sidebar"
          type="button"
          className="inline-flex items-center p-2 text-sm rounded-lg sm:hidden bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800/50"
        >
          {isSidebarOpen ? (
            <IoClose className="w-6 h-6 text-gray-900 dark:text-gray-200" />
          ) : (
            <IoMenu className="w-6 h-6 text-gray-900 dark:text-gray-200" />
          )}
        </button>
      </nav>

      <aside
        id="default-sidebar"
        className={`fixed top-0 left-0 z-40 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-cyan-500/20 shadow-lg overflow-hidden pt-[45px] duration-200 transition-transform h-full ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } sm:translate-x-0`}
        aria-label="Sidebar"
      >
        <div className="flex flex-col h-full justify-between">
          {/* Links Section */}
          <div className="flex-grow overflow-y-auto px-3 py-4">
            <ul className="space-y-2 font-medium">
              {/* Main links */}
              {isLogin && (
                <div>
                  <p className="text-gray-500 dark:text-cyan-400/70 text-xs uppercase tracking-wider mb-2">
                    Main
                  </p>
                  {menuItems.map((item, index) => {
                    const isActive =
                      location.pathname === item.link ||
                      location.pathname.startsWith(item.link + "/");

                    return (
                      <li key={index}>
                        <NavLink
                          to={item.link}
                          className={`flex items-center p-2 mb-1 rounded-md group transition-all duration-200 ${
                            isActive
                              ? "bg-gradient-to-r from-cyan-600 to-blue-500 text-white shadow-md"
                              : "hover:bg-gray-50 dark:hover:bg-gray-800/50 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                          }`}
                          onClick={handleLinkClick}
                        >
                          {React.cloneElement(item.icon, {
                            className: `w-5 h-5 transition-colors ${
                              isActive
                                ? "text-white"
                                : "text-gray-500 dark:text-cyan-400/70 group-hover:text-cyan-600 dark:group-hover:text-cyan-300"
                            }`,
                          })}
                          <span
                            className={`ml-3 font-medium ${
                              isActive
                                ? "font-semibold"
                                : "group-hover:text-cyan-600 dark:group-hover:text-cyan-300"
                            }`}
                          >
                            {item.name}
                          </span>
                          {isActive && (
                            <motion.div
                              className="ml-auto h-full w-1 bg-white rounded-l-full"
                              initial={{ opacity: 0, scaleX: 0 }}
                              animate={{ opacity: 1, scaleX: 1 }}
                              transition={{ duration: 0.3 }}
                            />
                          )}
                        </NavLink>
                      </li>
                    );
                  })}

                  <li>
                    <button
                      className="w-full flex items-center p-2 mb-1 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800/50 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white group transition-all duration-200"
                      onClick={handleReloadData}
                    >
                      <FaSyncAlt
                        className={`w-5 h-5 text-gray-500 dark:text-cyan-400/70 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 ${
                          loading && "animate-spin"
                        }`}
                      />
                      <span className="ml-3 font-medium group-hover:text-cyan-600 dark:group-hover:text-cyan-300">
                        Reload Data
                      </span>
                    </button>
                  </li>
                </div>
              )}

              {isLogin && (
                <p className="text-gray-500 dark:text-cyan-400/70 text-xs uppercase tracking-wider mb-2 pt-4">
                  Other
                </p>
              )}

              {isLogin ? (
                <li>
                  <button
                    className="flex items-center w-full p-2 mb-1 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800/50 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white group transition-all duration-200"
                    onClick={() => {
                      logout(); // This will trigger the confirmation modal
                      handleLinkClick();
                    }}
                  >
                    <FaSignOutAlt className="w-5 h-5 text-gray-500 dark:text-cyan-400/70 group-hover:text-cyan-600 dark:group-hover:text-cyan-300" />
                    <span className="ml-3 font-medium group-hover:text-cyan-600 dark:group-hover:text-cyan-300">
                      Logout
                    </span>
                  </button>
                </li>
              ) : (
                <li>
                  <NavLink
                    to="/login"
                    className={({ isActive }) =>
                      `flex items-center p-2 mb-1 rounded-md group transition-all duration-200 ${
                        isActive
                          ? "bg-gradient-to-r from-cyan-600 to-blue-500 text-white shadow-md"
                          : "hover:bg-gray-50 dark:hover:bg-gray-800/50 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                      }`
                    }
                    onClick={handleLinkClick}
                  >
                    <PiSignInBold
                      className={`w-5 h-5 ${
                        location.pathname === "/login"
                          ? "text-white"
                          : "text-gray-500 dark:text-cyan-400/70 group-hover:text-cyan-600 dark:group-hover:text-cyan-300"
                      }`}
                    />
                    <span
                      className={`ml-3 font-medium ${
                        location.pathname === "/login"
                          ? "font-semibold"
                          : "group-hover:text-cyan-600 dark:group-hover:text-cyan-300"
                      }`}
                    >
                      Login
                    </span>
                    {location.pathname === "/login" && (
                      <motion.div
                        className="ml-auto h-full w-1 bg-white rounded-l-full"
                        initial={{ opacity: 0, scaleX: 0 }}
                        animate={{ opacity: 1, scaleX: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </NavLink>
                </li>
              )}

              <li>
                <button
                  onClick={() => setIsDarkMode((prev) => !prev)}
                  className="flex items-center w-full p-2 mb-1 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800/50 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white group transition-all duration-200"
                >
                  {isDarkMode ? (
                    <IoSunny className="w-5 h-5 text-gray-500 dark:text-cyan-400/70 group-hover:text-cyan-600 dark:group-hover:text-cyan-300" />
                  ) : (
                    <IoMoon className="w-5 h-5 text-gray-500 dark:text-cyan-400/70 group-hover:text-cyan-600 dark:group-hover:text-cyan-300" />
                  )}
                  <span className="ml-3 font-medium group-hover:text-cyan-600 dark:group-hover:text-cyan-300">
                    {isDarkMode ? "Light Mode" : "Dark Mode"}
                  </span>
                </button>
              </li>
            </ul>
          </div>

          {/* User Info Section */}
          <UserInfoSideBar />
        </div>
      </aside>

      {/* Content Overlay for Mobile Screens */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 dark:bg-gray-950/70 z-30 sm:hidden backdrop-blur-sm"
          onClick={toggleSidebar}
        ></div>
      )}
    </div>
  );
};

export default Sidebar;
