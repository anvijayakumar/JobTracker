import axiosInstance from "../api/axios";

export const uploadResume = async (file) => {

  const formData = new FormData();

  formData.append("file", file);

  const response = await axiosInstance.post(
    "/users/resume",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};