import React, { useState, useEffect } from "react";
import { FaArrowAltCircleUp, FaArrowAltCircleDown } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const ScrollButtons = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [atBottom, setAtBottom] = useState(false);
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const toggleVisibility = () => {
      const isAtTop = window.pageYOffset < 10;
      setAtTop(isAtTop);

      setIsVisible(window.pageYOffset > 300);

      const isAtBottom =
        window.innerHeight + window.pageYOffset >=
        document.body.offsetHeight - 100;
      setAtBottom(isAtBottom);
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const scrollToBottom = () => {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth",
    });
  };

  return (
    <>
      <AnimatePresence>
        {isVisible && !atTop && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="fixed right-6 bottom-6 z-[1000] cursor-pointer"
            onClick={scrollToTop}
            title="Scroll to top"
          >
            <FaArrowAltCircleUp className="w-8 h-8 text-cyan-600 hover:text-cyan-700 transition-colors" />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!atBottom && !atTop && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="fixed right-6 top-20 z-[1000] cursor-pointer"
            onClick={scrollToBottom}
            title="Scroll to bottom"
          >
            <FaArrowAltCircleDown className="w-8 h-8 text-cyan-600 hover:text-cyan-700 transition-colors" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ScrollButtons;