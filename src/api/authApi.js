import axiosInstance from "./axiosInstance";

// Register a new customer
export const registerUser = async (userData) => {
  const response = await axiosInstance.post("/api/v1/auth/register", userData);

  return response.data;
};

// Authenticate using the credentials attached by the request interceptor.
export const authenticateUser = async () => {
  const response = await axiosInstance.post("/api/v1/auth/login");

  return response.data;
};
