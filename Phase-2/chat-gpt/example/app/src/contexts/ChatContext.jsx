import { createContext, useContext, useState } from "react";
import axios from "@/config/axios";
import toast from "react-hot-toast";

const ChatContext = createContext();

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChat must be used within a ChatProvider");
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const createChat = async (chatData) => {
    try {
      setLoading(true);
      // Replace with your API endpoint
      const response = await axios.post("/api/chats", chatData);
      const newChat = response.data;

      setChats((prev) => [newChat, ...prev]);
      setActiveChat(newChat);
      setMessages([]);

      toast.success("New chat created!");
      return { success: true, chat: newChat };
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create chat");
      return { success: false, error: error.response?.data?.message };
    } finally {
      setLoading(false);
    }
  };

  const fetchChats = async () => {
    try {
      setLoading(true);
      // Replace with your API endpoint
      const response = await axios.get("/api/v1/chats");
      console.log(response)
      setChats(response.data);
    } catch (error) {
      toast.error("Failed to fetch chats");
    } finally {
      setLoading(false);
    }
  };

  const selectChat = async (chatId) => {
    try {
      const chat = chats.find((c) => c.id === chatId);
      setActiveChat(chat);

      // Fetch messages for this chat
      const response = await axios.get(`/api/chats/${chatId}/messages`);
      setMessages(response.data);
    } catch (error) {
      toast.error("Failed to load chat");
    }
  };

  const sendMessage = async (content) => {
    if (!activeChat) return;

    try {
      setLoading(true);

      // Add user message to UI immediately
      const userMessage = {
        id: Date.now(),
        content,
        role: "user",
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, userMessage]);

      // Send message to API
      const response = await axios.post(
        `/api/chats/${activeChat.id}/messages`,
        {
          content,
        }
      );

      // Add assistant response
      const assistantMessage = response.data;
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      toast.error("Failed to send message");
      // Remove the user message if it failed
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  };

  const value = {
    chats,
    activeChat,
    messages,
    loading,
    createChat,
    fetchChats,
    selectChat,
    sendMessage,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};
