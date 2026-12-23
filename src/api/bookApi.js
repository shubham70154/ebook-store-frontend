import axiosInstance from "./axiosInstance";

export const getAllBooks = async () => {
  const response = await axiosInstance.get("/api/v1/books?page=0&size=20");
  return response.data?.content;
};

export const searchBooks = async (keyword) => {
  const response = await axiosInstance.get(
    "/api/v1/books/search?page=0&size=20",
    {
      params: { keyword },
    },
  );
  return response.data?.content;
};

export const getBookById = async (id) => {
  const response = await axiosInstance.get(`/api/v1/books/${id}`);
  return response.data;
};
