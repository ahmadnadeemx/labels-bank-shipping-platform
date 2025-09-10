import React from "react";
import "./App.css";
import Sidebar from "./compnents/Sidebar/Sidebar";
import { Outlet } from "react-router";
import { UserProvider } from "../context/UserContext";
import { AuthProvider } from "../context/AuthContext";
import { DataReloadProvider } from "../context/DataReloadContext";
import Loading from "./compnents/Loading/Loading";
import { Toaster } from "react-hot-toast";
import { DeleteModalProvider } from "../context/DeleteModalcontext";
import { AppProvider } from "../context/AppContext";

const App = () => {
  return (
    <AuthProvider>
      <AppProvider>
        <DeleteModalProvider>
          <UserProvider>
            <DataReloadProvider>
              <div className="flex">
                <Sidebar />

                <div
                  className={`flex-grow transition-all duration-300 pt-[50px] overflow-x-hidden sm:ml-64`}
                  style={{ minHeight: "100vh" }}
                >
                  <Outlet />
                  <Toaster />
                  <Loading />
                  {/* <ScrollButtons />  */}
                </div>
              </div>
            </DataReloadProvider>
          </UserProvider>
        </DeleteModalProvider>
      </AppProvider>
    </AuthProvider>
  );
};

export default App;
