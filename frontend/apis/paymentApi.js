import axiosInstance from "@/utils/axiosInstance";

export const createPayment = async (paymentData) => {
  try {
    const response = await axiosInstance.post("/payments/create", paymentData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const confirmPayment = async (paymentId) => {
  try {
    const response = await axiosInstance.post(`/payments/confirm/${paymentId}`);
    return response.data;
  } catch (error) {
    console.log(555555555555555)
    throw error;
  }
};

export const getPaymentById = async (paymentId) => {
  try {
    const response = await axiosInstance.get(`/payments/${paymentId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};