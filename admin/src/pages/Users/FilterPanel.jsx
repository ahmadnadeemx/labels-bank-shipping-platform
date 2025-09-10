import { motion, AnimatePresence } from "framer-motion";

const FilterPanel = ({ filterOpen, genderFilter, setGenderFilter }) => {
  const genderOptions = ["All", "Male", "Female", "Other"];

  const filterVariants = {
    hidden: { opacity: 0, y: -20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
    exit: { opacity: 0, y: -20, scale: 0.95, transition: { duration: 0.3 } },
  };

  return (
    <AnimatePresence mode="wait">
      {filterOpen && (
        <motion.div
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={filterVariants}
          className="relative flex justify-between bg-gray-200 dark:bg-gray-700 rounded-full p-1 mb-3 md:mb-6 overflow-hidden"
        >
          {genderOptions.map((gender) => (
            <button
              key={gender}
              onClick={() => setGenderFilter(gender)}
              className={`relative z-10 flex-1 text-center py-1 md:py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                genderFilter === gender
                  ? "text-white"
                  : "text-gray-700 dark:text-gray-300 hover:text-cyan-500"
              }`}
            >
              <span className="relative z-20">{gender}</span>
              {genderFilter === gender && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 shadow-md z-10"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </button>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FilterPanel;
