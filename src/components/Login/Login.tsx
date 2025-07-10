import React, { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import { loginDriver } from "../../redux/slices/authSlice";
import type { AppDispatch, RootState } from "../../redux/store/srore";
import type { TransportLoginFormProps } from "../../types/interfaces/TransportLoginFormProps";
import { useTranslation } from 'react-i18next';


  const Login: React.FC<TransportLoginFormProps> = ({ onSuccess }) => {
    const [driverId, setDriverId] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch<AppDispatch>();
    const { loading, error } = useSelector((state: RootState) => state.auth);
    const { t } = useTranslation(''); 
  
    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      console.log("Trying to login with:", driverId, password);
  
      const result = await dispatch(loginDriver({ driverId, password }));
      if (result.meta.requestStatus === "fulfilled") {
        onSuccess?.();
      }
    };
  
    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          placeholder={t("Login.driverId")}
          value={driverId}
          onChange={(e) => setDriverId(e.target.value)}
          required
        />
        <Input
          type="password"
          placeholder={t("Login.password")}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <div className="text-red-500 text-sm">{t(`Login.${error}`)}</div>}
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? t("Login.loading") : t("Login.login")}
        </Button>
      </form>
    );
  };


export default Login;
