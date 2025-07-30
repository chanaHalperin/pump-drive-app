import React from "react";

import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import LoginForm from "../../components/Login/Login";

const LoginScreen: React.FC = () => {
    const navigate = useNavigate();
    const { t } = useTranslation();

    const handleLoginSuccess = () => {
        navigate("/transports-list");
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-50">
            <div className="w-full max-w-md p-6 bg-white rounded shadow">
                <h1 className="text-2xl font-bold mb-6 text-center">
                    {t("Login.loginDrivers")}
                </h1>
                <LoginForm onSuccess={handleLoginSuccess} />
                <p className="mt-4 text-xs text-center text-gray-500">
                    {t("Login.byClickingLoginYouAgreeTo")}{" "}
                    <a
                        href="/privacy-policy"
                        className="underline hover:text-blue-600"
                    >
                        {t("Login.privacyPolicy")}
                    </a>
                </p>
            </div>
        </div>
    );
};

export default LoginScreen;
