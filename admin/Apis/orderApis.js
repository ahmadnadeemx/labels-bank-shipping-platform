import axiosInstance from "../utils/axiosInstance";

export const getAdminOrders = async (filters = {}) => {
  try {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });

    const response = await axiosInstance.get(`/admin/orders?${params}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getOrderStats = async () => {
  try {
    const response = await axiosInstance.get('/admin/orders/stats');
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updateOrder = async (orderId, data) => {
  try {
    const response = await axiosInstance.put(`/admin/orders/${orderId}`, data);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const uploadOutputFile = async (orderId, formData) => {
  try {
    const response = await axiosInstance.post(
      `/admin/orders/${orderId}/upload-output`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const downloadInputFile = async (orderId) => {
  try {
    const response = await axiosInstance.get(
      `/admin/orders/${orderId}/download-input`,
      {
        responseType: 'blob',
      }
    );

    // Create blob and download
    const blob = new Blob([response.data]);
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    // Get filename from content-disposition header
    const contentDisposition = response.headers['content-disposition'];
    let filename = 'input-file.csv';
    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
      if (filenameMatch && filenameMatch.length === 2) {
        filename = filenameMatch[1];
      }
    }
    
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    throw error;
  }
};

export const downloadOutputFile = async (orderId) => {
  try {
    const response = await axiosInstance.get(
      `/admin/orders/${orderId}/download-output`,
      {
        responseType: 'blob',
      }
    );

    // Create blob and download
    const blob = new Blob([response.data]);
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    // Get filename from content-disposition header
    const contentDisposition = response.headers['content-disposition'];
    let filename = 'output-file';
    if (contentDisposition) {
      const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
      if (filenameMatch && filenameMatch.length === 2) {
        filename = filenameMatch[1];
      }
    }
    
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch (error) {
    throw error;
  }
};

export const getOrderById = async (orderId) => {
  try {
    const response = await axiosInstance.get(`/admin/orders/${orderId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};