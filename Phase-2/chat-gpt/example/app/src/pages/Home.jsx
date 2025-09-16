import { useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useChat } from "@/contexts/ChatContext";
import { Navigate } from "react-router";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import ChatDisplay from "@/components/ChatDisplay";
import ChatInput from "@/components/ChatInput";

const Home = () => {
  const { isAuthenticated } = useAuth();
  const { fetchChats } = useChat();

  // useEffect(() => {
  //   if (isAuthenticated) {
  //     fetchChats();
  //   }
  // }, [isAuthenticated, fetchChats]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col md:ml-0">
          <ChatDisplay />
          <ChatInput />
        </div>
      </div>
    </div>
  );
};

export default Home;
