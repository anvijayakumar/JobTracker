import axiosInstance from "../api/axios";

export const getJobs = async () => {
  const response = await axiosInstance.get("/jobs");
  return response.data;
};

export const updateJobStatus = async (jobId, status) => {
  const response = await axiosInstance.put(`/jobs/${jobId}/status`, { status });
  return response.data;
};

export const createJob = async (jobData) => {
  const response = await axiosInstance.post("/jobs", jobData);
  return response.data;
};

export const addInterviewRound = async (jobId, interviewData) => {
  const response = await axiosInstance.post(
    `/jobs/${jobId}/interviews`,
    interviewData,
  );
  return response.data;
};

export const addRejectionDetails = async (jobId, rejectionData) => {
  const response = await axiosInstance.patch(
    `/jobs/${jobId}/rejection`,
    rejectionData,
  );
  return response.data;
};

export const updateInterviewRound = async (jobId, interviewId, data) => {
  const response = await axiosInstance.patch(
    `/jobs/${jobId}/interviews/${interviewId}`,
    data,
  );
  return response.data;
};

export const updateJob = async (jobId, data) => {
  const response = await axiosInstance.put(`/jobs/${jobId}`, data);
  return response.data;
};
export const updateRejection = async (jobId, data) => {
  const response = await axiosInstance.patch(`/jobs/${jobId}/rejection`, data);

  return response.data;
};
export const deleteJob = async (jobId) => {
  await axiosInstance.delete(`/jobs/${jobId}`);
};
