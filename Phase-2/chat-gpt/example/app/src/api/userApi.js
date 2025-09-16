import axios from "@/config/axios";

export const loginUserApi = async (userData) => {
  try {
    const response = await axios.post("/api/v1/users/login", userData);
    return response.data;
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};

export const registerUserApi = async (userData) => {
  try {
    const response = await axios.post("/api/v1/users/register", userData);
    return response.data;
  } catch (error) {
    console.error("Error registering:", error);
    throw error;
  }
};

export const logoutUserApi = async () => {
  try {
    const response = await axios.post("/api/v1/users/logout", {});
    return response.data;
  } catch (error) {
    console.error("Error logging out:", error);
    throw error;
  }
};

export const refreshusersTokenApi = async () => {
  try {
    const response = await axios.post("/api/v1/users/refresh-token", {});
    return response.data;
  } catch (error) {
    console.error("Error refreshing auth token:", error);
    throw error;
  }
};
