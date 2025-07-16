import React, { useEffect, useState } from "react";

import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";

import { loginDriver } from "../../redux/slices/authSlice";
import type { AppDispatch, RootState } from "../../redux/store/srore";
import type { TransportLoginFormProps } from "../../types/interfaces/TransportLoginFormProps";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const Login: React.FC<TransportLoginFormProps> = ({ onSuccess }) => {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((state: RootState) => state.auth);
  const token = useSelector((state: RootState) => state.auth.token); // ⬅️ חדש
  const { t } = useTranslation("");

  // הדפסה לקונסולה בכל שינוי טוקן
  useEffect(() => {
    console.log("🔐 טוקן מעודכן מ־Redux:", token);
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = await dispatch(loginDriver({ id, password }));
    if (result.meta.requestStatus === "fulfilled") {
      onSuccess?.();
    }
  };

  return (
    <>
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
          <div className="text-red-500 text-sm">{t(`Login.${error}`)}</div>
        )}
        <Button type="submit" disabled={loading} className="w-full">
          {loading ? t("Login.loading") : t("Login.login")}
        </Button>
      </form>

      {/* הצגת הטוקן במסך */}
      {token && (
        <div className="text-xs text-green-700 mt-4 break-all">
          ✅ Token: {token}
        </div>
      )}
    </>
  );
};

export default Login;
