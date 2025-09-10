import axios from "axios";

const API_URL = "http://localhost:3000/api/auth"; // chỉnh theo backend của bạn

// Login
export const login = (data) => {
  return axios.post(`${API_URL}/login`, data);
};

// Register
export const register = (data) => {
  return axios.post(`${API_URL}/register`, data);
};

// Forgot Password
export const forgotPassword = (data) => {
  return axios.post(`${API_URL}/forgotpassword`, data);
};

// Reset Password
export const resetPassword = (token, data) => {
  return axios.post(`${API_URL}/resetpassword/${token}`, data);
};

// 👇 Thêm hàm apiMe để fix lỗi
export const apiMe = (token) => {
  return axios.get(`${API_URL}/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
