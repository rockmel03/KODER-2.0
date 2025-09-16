import LoginForm from "@/components/LoginForm";
import { useAuth } from "@/contexts/AuthContext";
import { Navigate } from "react-router";

const Login = () => {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <LoginForm />;
};

export default Login;
