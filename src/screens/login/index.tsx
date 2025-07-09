import React from "react";
import LoginForm from "../../components/LoginScreen/TransportLoginForm";
import { useNavigate } from "react-router-dom";

const LoginScreen: React.FC = () => {
  const navigate = useNavigate();

  const handleLoginSuccess = () => {
    navigate("/TransportsListScreen");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="w-full max-w-md p-6 bg-white rounded shadow">
        <h1 className="text-2xl font-bold mb-6 text-center">login driver</h1>
        <LoginForm onSuccess={handleLoginSuccess} />
        <p className="mt-4 text-xs text-center text-gray-500">
          By clicking login, you agree to the{" "}
          <a href="/privacy-policy" className="underline hover:text-blue-600">
            privacy policy
          </a>
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;
