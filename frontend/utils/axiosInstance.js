import axios from "axios";
import toast from "react-hot-toast";
import { getAuthHeaders } from "../utils/getAuthHeaders";

const axiosInstance = axios.create({
  baseURL: `${process.env.NEXT_PUBLIC_API_BASE_URL}/api`,
});

// Request interceptor to add the auth token to requests
axiosInstance.interceptors.request.use((config) => {
  const headers = getAuthHeaders(); // Get the auth headers
  if (headers.Authorization) {
    config.headers.Authorization = headers.Authorization; // Add the Authorization header
  }
  return config;
});

// Response interceptor to handle errors and show toast messages
axiosInstance.interceptors.response.use(
  (response) => {
    // Do not show toast here. Let the component handle it.
    return response;
  },
  (error) => {
    const showMessage = error.response?.data?.showMessage;

    if (error.response) {
      // Handle specific error messages from the API
      if (error.response.data.message) {
        if (showMessage) {
          toast.error(error.response.data.message);
        }
      } else {
        if (showMessage) {
          toast.error("An error occurred. Please try again.");
        }
      }
    } else if (error.request) {
      // The request was made but no response was received
      if (showMessage) {
        toast.error("No response from the server. Please check your network connection.");
      }
    } else {
      // Something happened in setting up the request
      if (showMessage) {
        toast.error("An unexpected error occurred. Please try again.");
      }
    }

    return Promise.resolve({
      data: null,
      error: error.response?.data || error.message,
    });
  }
);

export default axiosInstance;
