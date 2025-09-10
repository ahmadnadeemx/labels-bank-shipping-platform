import { createContext, useState, useEffect, useContext, use } from "react";
import { useRouter } from "next/router";
import toast from "react-hot-toast";
import {
  loginWithToken,
  loginUser,
  signupUser,
  verifyUserOTP,
  resendUserOTP,
} from "../apis/userApi";
export const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [authToken, setAuthToken] = useState("");
  const [userData, setUserData] = useState({});
  const [isLogin, setIsLogin] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const [initialRoute, setInitialRoute] = useState(router.pathname);
  const [showNavigationButtons, setShowNavigationButtons] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [logoutSuccess, setLogoutSuccess] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      setAuthToken(token);
    } else {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (authToken) {
      localStorage.setItem("authToken", authToken);
    } else {
      localStorage.removeItem("authToken");
    }
  }, [authToken]);

  console.log("initialRoute : ", initialRoute);

  const handleRedirect = () => {
    if (
      initialRoute !== "/login" &&
      initialRoute !== "/signup" &&
      initialRoute !== "/otp-verification"
    ) {
      router.push(initialRoute);
      console.log("1111111111111")
    } else {
      console.log("2222222222")
      router.push("/");
    }
  };

  useEffect(() => {
    const fetchUserData = async () => {
      if (authToken) {
        try {
          const response = await loginWithToken(authToken);
          if (!response?.success) {
            logout(false);
            return;
          }
          if (!response?.data?.userData) {
            logout(false);
            return;
          }
          setUserData(response.data.userData);
          if (response.data.userData.isVerified) {
            setIsLogin(true);
            handleRedirect();
          } else {
            router.push("/otp-verification");
          }
        } catch (error) {
          logout();
        } finally {
          setIsLoading(false);
          setShowNavigationButtons(true);
        }
      } else {
        setIsLoading(false);
        setTimeout(() => {
          setShowNavigationButtons(true);
        }, 2000);
      }
    };
    fetchUserData();
  }, [authToken]);

  useEffect(() => {
    if (isLoading) return;
    const protectedRoutes = ["/dashboard", "/profile"];
    const publicRoutes = ["/login", "/signup", "/otp-verification"];
    const isProtectedRoute = protectedRoutes.includes(router.pathname);
    const isPublicRoute = publicRoutes.includes(router.pathname);
    if (!isLogin && isProtectedRoute) {
      setInitialRoute(router.pathname);
      router.push("/login");
    } else if (isLogin && isPublicRoute) {
      if (Object.keys(userData).length > 0) {
        handleRedirect();
      } else {
        logout(true);
      }
    }
  }, [isLogin, isLoading, router, userData]);

  useEffect(() => {
    if (Object.keys(userData)?.length > 0 && !userData?.isVerified) {
      router.push("/otp-verification");
    }
  }, [isLogin, userData]);

  useEffect(() => {
    if (
      isLogin &&
      userData.isVerified &&
      router.pathname === "/otp-verification"
    )
      router.push("/");
  }, [isLogin, userData, router]);

  const login = async (email, password) => {
    try {
      const response = await loginUser(email, password);
      if (response?.success) {
        setAuthToken(response?.data?.authToken);
        setUserData(response?.data?.userData);
        if (response?.data?.userData.isVerified) {
          setIsLogin(true);
          handleRedirect();
        } else {
          router.push("/otp-verification");
        }
      }
    } catch (error) {
      throw error;
    }
  };

  const signup = async ({
    name,
    email,
    password,
    age,
    contactNo,
    availableDays,
    gender,
  }) => {
    try {
      const response = await signupUser(
        name,
        email,
        password,
        age,
        contactNo,
        availableDays,
        gender
      );
      if (response?.success) {
        setAuthToken(response?.data?.authToken);
        setUserData(response?.data?.userData);
        router.push("/otp-verification");
      }
    } catch (error) {
      throw error;
    }
  };

  const verifyOTP = async (otp) => {
    try {
      const response = await verifyUserOTP(otp);
      if (response?.success) {
        setAuthToken(response?.data?.authToken);
        setUserData(response?.data?.userData);
        setIsLogin(true);
        handleRedirect();
      } else if (!response?.success) {
        throw new Error("Invalid Otp");
      }
    } catch (error) {
      throw error;
    }
  };

  const resendOTP = async () => {
    try {
      const response = await resendUserOTP();
      if (response?.success) {
        toast.success("OTP resent successfully!");
      }
    } catch (error) {
      throw error;
    }
  };

  const performLogout = () => {
    setAuthToken("");
    setUserData({});
    setIsLogin(false);
    localStorage.clear();
    setLogoutSuccess(true);

    // After 1 second, close the modal and redirect
    setTimeout(() => {
      setShowLogoutModal(false);
      setLogoutSuccess(false);
      router.push("/login");
    }, 300);
  };

  const logout = (showPopup = true) => {
    if (showPopup) {
      // Show confirmation modal
      setShowLogoutModal(true);
      setLogoutSuccess(false);
    } else {
      // Direct logout without confirmation
      performLogout();
    }
  };

  const handleSkipVerification = () => {
    setAuthToken("");
    setIsLogin(false);
    setUserData({});
    handleRedirect();
  };

  return (
    <AuthContext.Provider
      value={{
        authToken,
        userData,
        isLogin,
        isLoading,
        login,
        signup,
        verifyOTP,
        resendOTP,
        logout,
        showNavigationButtons,
        handleSkipVerification,
        showLogoutModal,
        setShowLogoutModal,
        logoutSuccess,
        setLogoutSuccess,
        performLogout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
