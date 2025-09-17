import axiosInstance from "@/utils/axiosInstance";

export const uploadFile = async (file) => {
  try {
    const formData = new FormData();
    formData.append("file", file);
    
    const response = await axiosInstance.post("/files/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const uploadMultipleFiles = async (files) => {
  try {
    const formData = new FormData();
    files.forEach(file => {
      formData.append("files", file);
    });
    
    const response = await axiosInstance.post("/files/upload-multiple", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};