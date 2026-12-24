import axiosInstance from "./axiosInstance";

export const createOrder = async (idempotencyKey) => {
  const response = await axiosInstance.post(
    "/api/v1/orders/checkout",
    {},
    {
      headers: {
        "Idempotency-Key": idempotencyKey,
      },
    },
  );

  return response.data;
};

export const getOrderById = async (orderId) => {
  const response = await axiosInstance.get(`/api/v1/orders/${orderId}`);
  return response.data;
};

export const getMyOrders = async () => {
  const response = await axiosInstance.get("/api/v1/orders?page=0&size=20");
  return response.data?.content;
};
