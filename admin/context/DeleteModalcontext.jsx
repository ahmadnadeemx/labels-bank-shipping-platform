import React, { createContext, useContext, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const DeleteModalContext = createContext(null);

export const useDeleteModal = () => {
  const context = useContext(DeleteModalContext);
  if (!context) {
    throw new Error("useDeleteModal must be used within a DeleteModalProvider");
  }
  return context;
};

export const DeleteModalProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [modalData, setModalData] = useState({
    heading: "",
    firstStr: "",
    main: "",
    lastStr: "",
  });
  const [onDeleteCallback, setOnDeleteCallback] = useState(() => () => {});
  const [onCancelCallback, setOnCancelCallback] = useState(() => () => {});

  const openDeleteModal = (dataObj, onDelete, onCancel) => {
    if (
      !dataObj ||
      typeof dataObj !== "object" ||
      !dataObj.heading ||
      !dataObj.firstStr ||
      !dataObj.main ||
      !dataObj.lastStr
    ) {
      throw new Error(
        "openDeleteModal: First parameter must be an object with keys: heading, firstStr, main, lastStr"
      );
    }

    if (typeof onDelete !== "function") {
      throw new Error(
        "openDeleteModal: Second parameter must be a function (onDelete)"
      );
    }

    if (onCancel && typeof onCancel !== "function") {
      throw new Error(
        "openDeleteModal: Third parameter must be a function (onCancel) if provided"
      );
    }

    setModalData(dataObj);
    setIsDeleting(false);
    setShowConfirmation(false);

    setOnDeleteCallback(() => async () => {
      setIsDeleting(true);
      try {
        await onDelete();
        setShowConfirmation(true);
        setTimeout(() => {
          setIsOpen(false);
          setShowConfirmation(false);
        }, 1200); // Reduced from 1500ms to 1200ms
      } catch (error) {
        setIsDeleting(false);
      }
    });

    setOnCancelCallback(() => () => {
      if (onCancel) onCancel();
      setIsOpen(false);
    });

    setIsOpen(true);
  };

  const closeDeleteModal = () => {
    if (!isDeleting) {
      setIsOpen(false);
    }
  };

  const closeConfirmation = () => {
    setShowConfirmation(false);
    setIsOpen(false);
  };

  return (
    <DeleteModalContext.Provider value={{ openDeleteModal, closeDeleteModal }}>
      {children}
      import {(motion, AnimatePresence)} from "framer-motion";
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={isDeleting ? undefined : onCancelCallback}
          >
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/30 dark:bg-black/60 backdrop-blur-sm"
              aria-hidden="true"
              onClick={isDeleting ? undefined : onCancelCallback}
            />

            {/* Modal Card */}
            <motion.div
              initial={{ y: 200, opacity: 0 }}
              animate={{
                y: 0,
                opacity: 1,
                transition: { type: "spring", stiffness: 400, damping: 25 },
              }}
              exit={{
                y: 200,
                opacity: 0,
                transition: { duration: 0.3 },
              }}
              className="z-50 bg-white dark:bg-gray-900 rounded-xl shadow-2xl p-6 max-w-sm w-full border border-gray-200 dark:border-gray-700"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-2">
                {modalData.heading}
              </h3>

              {/* Body */}
              <p className="text-sm text-gray-500 dark:text-gray-400 pb-[20px] mb-12">
                {modalData.firstStr}{" "}
                <span className="font-bold text-red-500">{modalData.main}</span>{" "}
                {modalData.lastStr}
              </p>

              {/* Footer */}
              <div className="flex justify-end space-x-3">
                <button
                  onClick={onCancelCallback}
                  disabled={isDeleting}
                  className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  onClick={onDeleteCallback}
                  disabled={isDeleting}
                  className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white shadow-md dark:shadow-none transition-colors flex items-center justify-center gap-2 min-w-[100px] relative overflow-hidden"
                >
                  {isDeleting ? (
                    <>
                      {/* Background progress bar */}
                      <motion.div
                        className="absolute inset-0 bg-red-700"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1.5, ease: "linear" }}
                      />
                      {/* Loader Spinner */}
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="w-5 h-5 rounded-full border-2 border-white border-t-transparent relative z-10"
                      />
                      <span className="relative z-10">Deleting...</span>
                    </>
                  ) : (
                    "Delete"
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Confirmation Popup */}
      <AnimatePresence>
        {showConfirmation && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeConfirmation} // Allow closing by clicking outside
          >
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black/30 dark:bg-black/60 backdrop-blur-sm"
              aria-hidden="true"
              onClick={closeConfirmation}
            />

            {/* Modal Card */}
            <motion.div
              initial={{ y: 200, opacity: 0 }}
              animate={{
                y: 0,
                opacity: 1,
                transition: { type: "spring", stiffness: 400, damping: 25 },
              }}
              exit={{
                y: 200,
                opacity: 0,
                transition: { duration: 0.3 },
              }}
              className="z-50 bg-white dark:bg-gray-900 rounded-xl shadow-2xl p-6 max-w-sm w-full border border-gray-200 dark:border-gray-700 flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Success Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  damping: 12,
                  stiffness: 300,
                }}
                className="bg-gradient-to-r from-green-500 to-emerald-500 p-4 rounded-full mb-4 shadow-md"
              >
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </svg>
              </motion.div>

              {/* Title */}
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                Successfully Deleted!
              </h3>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-300 text-sm text-center">
                The item has been permanently removed.
              </p>

              {/* Auto-close progress bar */}
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "linear" }}
                className="h-1 bg-gradient-to-r from-green-500 to-emerald-500 mt-5 rounded-full"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </DeleteModalContext.Provider>
  );
};
