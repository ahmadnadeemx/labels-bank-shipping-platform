import React, { createContext, useContext, useEffect } from "react";
import { useLocation } from "react-router-dom";

// Create context
const AppContext = createContext();

// Provider component
export const AppProvider = ({ children }) => {
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [location.pathname]);

  return <AppContext.Provider value={{}}>{children}</AppContext.Provider>;
};

// Custom hook for using context
export const useAppContext = () => useContext(AppContext);
