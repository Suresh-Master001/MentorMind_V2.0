import axios from "axios";

const API_URL = "http://localhost:5000/api/auth";

// Helper to get token
const getToken = () => localStorage.getItem("token");

// LOGIN
export const login = async (email, password, employeeId) => {
  try {
    const response = await axios.post(`${API_URL}/login`, {
      email,
      password,
      employeeId,
    });

    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data));
    }

    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Login failed";
  }
};

// REGISTER
export const register = async (name, email, password, employeeId, role) => {
  try {
    const response = await axios.post(`${API_URL}/register`, {
      name,
      email,
      password,
      employeeId,
      role,
    });

    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Registration failed";
  }
};

// LOGOUT
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// GET CURRENT USER
export const getCurrentUser = async () => {
  try {
    const token = getToken();
    if (!token) return null;
    
    const response = await axios.get(`${API_URL}/me`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    logout();
    throw error.response?.data?.message || "Failed to get current user";
  }
