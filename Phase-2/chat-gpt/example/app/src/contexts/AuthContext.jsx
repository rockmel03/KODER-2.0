import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  loginUserApi,
  logoutUserApi,
  refreshusersTokenApi,
  registerUserApi,
} from "../api/userApi";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState(null);

  useEffect(() => {
    if (!token) {
      refreshusersTokenApi()
        .then((response) => {
          const { accessToken: token } = response.data;
          axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
          setToken(token);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [token]);

  const login = async (credentials) => {
    try {
      setLoading(true);

      const response = await loginUserApi(credentials);
      const { user, accessToken: token } = response.data;

      setUser(user);
      setToken(token);
      localStorage.setItem("token", token);
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      toast.success("Successfully logged in!");
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
      return { success: false, error: error.response?.data?.message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setLoading(true);

      const response = await registerUserApi(userData);
      const { user, accessToken: token } = response.data;

      setUser(user);
      setToken(token);
      localStorage.setItem("token", token);
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

      toast.success("Registration successful! Please login.");
      return { success: true };
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
      return { success: false, error: error.response?.data?.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    const response = await logoutUserApi();
    if (response.status) {
      setUser(null);
      setToken(null);
      localStorage.removeItem("token");
      delete axios.defaults.headers.common["Authorization"];
      toast.success("Successfully logged out!");
    }
  };

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
