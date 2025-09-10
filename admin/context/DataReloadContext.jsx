import React, { createContext, useState, useEffect, useContext } from "react";
import { useAuth } from "./AuthContext";
import toast from "react-hot-toast";
import { useUserContext } from "./UserContext";

const DataReloadContext = createContext();

export const DataReloadProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const { authToken, isLogin } = useAuth();
  const { handleGetAllUsers } = useUserContext();
  const handleReloadData = async () => {
    try {
      if (!authToken) return;
      await Promise.all([
        handleGetAllUsers(),
        // handleGetAllAttendances(),
        // loadSalaryPayments(),
        // handleGetAllemployeeSalaries(),
      ]);
    } catch (error) {
      console.error("Error in reloading the data:", error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const reloadData = async () => {
    setLoading(true);
    setTimeout(() => {
      handleReloadData();
    }, 100);
  };

  useEffect(() => {
    if (isLogin) {
      reloadData();
    }
  }, [isLogin]);

  return (
    <DataReloadContext.Provider value={{ loading, reloadData }}>
      {children}
    </DataReloadContext.Provider>
  );
};

export const useDataReload = () => {
  const context = useContext(DataReloadContext);
  if (!context) {
    throw new Error("useDataReload must be used within a DataReloadProvider");
  }
  return context;
};
