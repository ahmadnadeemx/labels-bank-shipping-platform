import axiosInstance from "@/utils/axiosInstance";

export const loginWithToken = async () => {
  try {
    const response = await axiosInstance.get("/users/login-by-token");
    return response.data;
  } catch (error) {
    // Clear local storage and return null when unauthorized
    if (error.response?.status === 401 || error.response?.status === 404) {
      localStorage.clear();
      return { success: false, error: "Session expired" };
    }
    throw error;
  }
};
export const loginUser = async (email, password) => {
  try {
    const response = await axiosInstance.post("/users/login", {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error
  }
};

export const loginAdmin = async (email, password) => {
  try {
    const response = await axiosInstance.post("/users/login-admin", {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error
  }
};
export const signupUser = async (
  fullName,
  email,
  password,
  age,
  contactNo,
  availableDays,
  gender  // Add gender parameter
) => {
  try {
    const response = await axiosInstance.post("/users/signup", {
      name: fullName,
      email,
      password,
      age,
      contactNo,
      availableDays,
      gender  // Add gender to request body
    });
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
export const verifyUserOTP = async (otp) => {
  try {
    const response = await axiosInstance.post("/users/verify-user-otp", {
      otp,
    });
    return response.data;
  } catch (error) {
    throw error
  }
};

export const resendUserOTP = async () => {
  try {
    const response = await axiosInstance.post("/users/resend-user-otp");
    return response.data;
  } catch (error) {
    console.log(error);
    throw error

  }
};
