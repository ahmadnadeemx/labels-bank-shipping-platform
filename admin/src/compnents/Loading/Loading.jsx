import React from "react";
import { useDataReload } from "../../../context/DataReloadContext";
import { useAuth } from "../../../context/AuthContext";
import "./Loading.css";

const Loading = () => {
  const { loading: dataReloadLoading } = useDataReload();
  const { loading: autoLogging } = useAuth();

  // If both are false, return null
  if (!dataReloadLoading && !autoLogging) return null;

  // Overlay styles
  const overlayClassName =
    "loading-overlay flex flex-col items-center justify-center fixed top-0 left-0 w-full h-full bg-gray-900 z-50";

  return (
    <div className={overlayClassName}>
      <div className="loader"></div>
      <p className="loading-text">Loading data...</p>
    </div>
  );
};

export default Loading;
