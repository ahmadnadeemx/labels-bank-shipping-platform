import React from "react";
import { useDataReload } from "../../../context/DataReloadContext";
import "./Loading.css";
import { useAuth } from "../../../context/AuthContext";

const Loading = () => {
  const { loading: dataReloadLoading } = useDataReload();
  const { loading: autoLogging } = useAuth();

  // If both are false, return null
  if (!dataReloadLoading && !autoLogging) return null;

  // Decide className based on which loader is active
  const overlayClassName = autoLogging
    ? "gap-2 flex flex-col items-center justify-center fixed top-0 left-0 w-full h-full bg-gray-900 z-50 opacity-100"
    : "loading-overlay gap-2 flex flex-col items-center justify-center fixed top-0 left-0 w-full h-full bg-gray-900 z-50";

  return (
    <div className={overlayClassName}>
      <div className="loader"></div>
    </div>
  );
};

export default Loading;
