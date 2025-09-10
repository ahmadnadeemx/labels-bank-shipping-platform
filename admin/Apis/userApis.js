import toast from "react-hot-toast";
import axiosInstance from "../utils/axiosInstance";
export const handleGetAppUsersApi = async () => {
  try {
    let response = await axiosInstance.get("/users");
    return response.data;
  } catch (err) {
    throw err;
  }
};

export const deleteUserApi = async (userId) => {
  try {
    if (!userId) {
      toast.error("User ID is required");
      return;
    }

    const response = await axiosInstance.delete(`/users/${userId}`);
    return response.data;
  } catch (error) {
    console.error("Failed to delete user:", error);
    throw error
  }
};


export const updateUserProfileApi = (userId, userData) => {
  return axiosInstance.put(`/users/${userId}`, userData);
};
