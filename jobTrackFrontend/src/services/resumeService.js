import axiosInstance from "../api/axios";

export const uploadResume = async (file) => {
  const formData = new FormData();
  formData.append("file", file);
  const response = await axiosInstance.post("/resume", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const deleteResume = async () => {
  const response = await axiosInstance.delete("/resume");
  return response.data;
};

export const manualResumeMatch = async (jobDescription) => {
  const response = await axiosInstance.post("/resume/match", {
    jobDescription,
  });
  return response.data;
};
export const matchResumeWithJob = async (jobId) => {
  const response = await axiosInstance.post(`/resume/match/${jobId}`);
  return response.data;
};
export const getResume = async () => {
  const response = await axiosInstance.get("/resume");
  return response.data;
};