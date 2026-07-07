import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const analyticsApi = axios.create({
  baseURL: API_BASE_URL,
});

analyticsApi.interceptors.request.use((config) => {

  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;

});

analyticsApi.interceptors.response.use(

  (response) => response,

  (error) => {

    if (error.response?.status === 401) {

      localStorage.removeItem("token");
      localStorage.removeItem("name");

      window.location.href = "/login";
    }

    return Promise.reject(error);

  }

);

export const getAnalytics = async () => {

  const response = await analyticsApi.get("/jobs/analytics");

  return response.data;

};