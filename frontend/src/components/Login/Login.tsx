import React, { useState } from "react";

import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";

import { updateJustLogin } from "../../redux/slices/ActiveOrder";
import { connectUser } from "../../redux/slices/ConnectUser";
import { loginDriver } from "../../redux/slices/authSlice";
import {
    type AppDispatch,
    type RootState,
    store,
} from "../../redux/store/store";
import type { TransportLoginFormProps } from "../../types/interfaces/transport";
import { IsActiveOrder } from "../../utils/IsActiveOrder";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const Login: React.FC<TransportLoginFormProps> = ({ onSuccess }) => {
    const [id, setId] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch<AppDispatch>();
    const { loading, error } = useSelector((state: RootState) => state.auth);
    const { t } = useTranslation("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const result = await dispatch(loginDriver({ id, password }));
        if (result.meta.requestStatus === "fulfilled") {
            const getState = () => store.getState();
            IsActiveOrder(dispatch, getState);
            dispatch(updateJustLogin(true));
            dispatch(connectUser(id));
            onSuccess?.();
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Input
                placeholder={t("Login.driverId")}
                value={id}
                onChange={(e) => setId(e.target.value)}
                required
            />
            <Input
                type="password"
                placeholder={t("Login.password")}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
            {error && (
                <div className="text-red-500 text-sm">
                    {t(`Login.${error}`)}
                </div>
            )}
            <Button
                onSubmit={handleSubmit}
                disabled={loading}
                className="w-full"
            >
                {loading ? t("Login.loading") : t("Login.login")}
            </Button>
        </form>
    );
};

export default Login;
