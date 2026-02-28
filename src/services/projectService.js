import axios from "axios";

const API_URL = "http://localhost:5000/api/projects";

// Helper to get auth header
const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// GET ALL PROJECTS
export const getProjects = async () => {
  try {
    const response = await axios.get(API_URL, getAuthHeader());
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch projects";
  }
};

// CREATE PROJECT
export const createProject = async (projectData) => {
  try {
    const response = await axios.post(
      API_URL,
      projectData,
      getAuthHeader()
    );
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to create project";
  }
};

// UPDATE PROJECT
export const updateProject = async (id, updatedData) => {
  try {
    const response = await axios.put(
      `${API_URL}/${id}`,
      updatedData,
      getAuthHeader()
    );
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to update project";
  }
};

// DELETE PROJECT
export const deleteProject = async (id) => {
  try {
    const response = await axios.delete(
      `${API_URL}/${id}`,
      getAuthHeader()
    );
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to delete project";
  }
};

// GET PROJECT BY ID
export const getProjectById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/${id}`, getAuthHeader());
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch project";
  }
};

// GET PROJECT TASKS
export const getProjectTasks = async (projectId) => {
  try {
    const response = await axios.get(`${API_URL}/${projectId}/tasks`, getAuthHeader());
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || "Failed to fetch project tasks";
  }
};
