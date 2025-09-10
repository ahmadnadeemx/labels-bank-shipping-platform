import React from "react";
import { Dialog } from "@headlessui/react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { FiLogOut } from "react-icons/fi";

const LogoutConfirmationModal = () => {
  const {
    showLogoutModal,
    setShowLogoutModal,
    logoutSuccess,
    performLogout
  } = useAuth();

  const handleCancel = () => {
    setShowLogoutModal(false);
  };

  const handleConfirm = () => {
    performLogout();
  };

  return (
    <AnimatePresence>
      {showLogoutModal && (
        <Dialog
          open={showLogoutModal}
          onClose={handleCancel}
          className="fixed inset-0 z-50 flex items-center justify-center"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm"
            aria-hidden="true"
            onClick={handleCancel}
          />

          <motion.div
            initial={{ y: 200, opacity: 0 }}
            animate={{
              y: 0,
              opacity: 1,
              transition: {
                type: "spring",
                stiffness: 400,
                damping: 25,
              },
            }}
            exit={{
              y: 200,
              opacity: 0,
              transition: { duration: 0.3 },
            }}
            className="z-50 bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {true ? (
              // Confirmation State
              <>
                <Dialog.Title className="text-lg font-semibold text-gray-800">
                  Are you sure you want to logout?
                </Dialog.Title>
                <Dialog.Description className="text-sm text-gray-500 mt-1">
                  You will be logged out of your account.
                </Dialog.Description>

                <div className="mt-5 flex justify-end space-x-3">
                  <button
                    onClick={handleCancel}
                    className="neutral_btn"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirm}
                    className="red_btn"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              // Success State
              <div className="flex flex-col items-center">
                {/* Icon Badge */}
                <div className="bg-gradient-to-r from-amber-500 to-pink-500 p-4 rounded-full mb-4 shadow-md">
                  <FiLogOut className="text-white text-3xl" />
                </div>

                {/* Title */}
                <h2 className="text-lg font-bold text-gray-900 mb-2">
                  Logged Out Successfully
                </h2>

                {/* Description */}
                <p className="text-gray-600 text-sm">
                  You have been successfully logged out.
                </p>
              </div>
            )}
          </motion.div>
        </Dialog>
      )}
    </AnimatePresence>
  );
};

export default LogoutConfirmationModal;