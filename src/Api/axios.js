import axios from "axios"

const axiosInstance = axios.create({
  // baseURL: "http://127.0.0.1:5001/e-hani/us-central1/api",
  baseURL: "https://amzon-backend-2010-1.onrender.com",
});

export {axiosInstance}