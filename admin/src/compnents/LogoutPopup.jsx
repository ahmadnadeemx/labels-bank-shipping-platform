import { Dialog } from "@headlessui/react";
import { motion, AnimatePresence } from "framer-motion";
import { FiLogOut } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

const LogoutModal = () => {
  const {
    isLogin,
    logout,
    showLogoutModal,
    setShowLogoutModal,
    logoutSuccess,
    setLogoutSuccess
  } = useAuth();

  const handleCancel = () => {
    setShowLogoutModal(false);
  };

  const handleConfirm = () => {
    logout(false);  
    setLogoutSuccess(true);
    
    // After 1 second, close the modal
    setTimeout(() => {
      setShowLogoutModal(false);
      setLogoutSuccess(false);
    }, 1000);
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
            className="fixed inset-0 bg-black/30 dark:bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
            onClick={handleCancel}
          />

          {/* Modal Card */}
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
            className="z-50 bg-white dark:bg-gray-900 rounded-xl shadow-2xl p-6 max-w-sm w-full border border-gray-200 dark:border-gray-700"
            onClick={(e) => e.stopPropagation()}
          >
            {!logoutSuccess ? (
              // Confirmation State
              <>
                <Dialog.Title className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                  Are you sure you want to logout?
                </Dialog.Title>

                <Dialog.Description className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  You will be logged out of your account.
                </Dialog.Description>

                <div className="mt-5 flex justify-end space-x-3">
                  <button
                    onClick={handleCancel}
                    className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-200 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirm}
                    className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white shadow-md dark:shadow-none transition-colors"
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
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  Logged Out Successfully
                </h2>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-300 text-sm">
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

export default LogoutModal;