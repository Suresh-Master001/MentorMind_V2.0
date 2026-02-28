import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks";

// Helper for auth header
const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// GET TASKS (optionally by projectId)
export const getTasks = async (projectId) => {
  try {
    const response = await axios.get(
      projectId ? `${API_URL}?projectId=${projectId}` : API_URL,
      getAuthHeader()
    );
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch tasks";
  }
};

// CREATE TASK
export const createTask = async (taskData) => {
  try {
    const response = await axios.post(
      API_URL,
      taskData,
      getAuthHeader()
    );
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to create task";
  }
};

// UPDATE TASK
export const updateTask = async (id, updatedData) => {
  try {
    const response = await axios.put(
      `${API_URL}/${id}`,
      updatedData,
      getAuthHeader()
    );
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to update task";
  }
};

// DELETE TASK
export const deleteTask = async (id) => {
  try {
    const response = await axios.delete(
      `${API_URL}/${id}`,
      getAuthHeader()
    );
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to delete task";
  }
};

// UPDATE TASK STATUS (for drag and drop)
export const updateTaskStatus = async (id, status) => {
  try {
    const response = await axios.patch(
      `${API_URL}/${id}/status`,
      { status },
      getAuthHeader()
    );
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to update task status";
  }
};

// GET TASK BY ID
export const getTaskById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`, getAuthHeader());
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch task";
  }
};
