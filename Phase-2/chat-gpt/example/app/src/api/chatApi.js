import axios from "@/config/axios";

export const getAllChats = async () => {
  try {
    const response = await axios.get("/api/v1/chats");
    return response.data;
  } catch (error) {
    console.error("Error fetching chats:", error);
    throw error;
  }
};

export const createChat = async (chatData) => {
  try {
    const response = await axios.post("/api/v1/chats", chatData);
    return response.data;
  } catch (error) {
    console.error("Error creating chat:", error);
    throw error;
  }
};

export const getChatById = async (chatId) => {
  try {
    const response = await axios.get(`/api/v1/chats/${chatId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching chat:", error);
    throw error;
  }
};

export const updateChat = async (chatId, chatData) => {
  try {
    const response = await axios.put(`/api/v1/chats/${chatId}`, chatData);
    return response.data;
  } catch (error) {
    console.error("Error updating chat:", error);
    throw error;
  }
};

export const deleteChat = async (chatId) => {
  try {
    const response = await axios.delete(`/api/v1/chats/${chatId}`);
    return response.data;
  } catch (error) {
    console.error("Error deleting chat:", error);
    throw error;
  }
};
