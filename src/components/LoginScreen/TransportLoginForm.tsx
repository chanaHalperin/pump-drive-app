import React, { useState } from "react";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { loginDriver } from "../../redux/slices/authSlice";
import type { AppDispatch, RootState } from "../../redux/store/srore";
import type { TransportLoginFormProps } from "../../types/interfaces/TransportLoginFormProps";


const TransportLoginForm: React.FC<TransportLoginFormProps> = ({ onSuccess }) => {
  const [driverId, setDriverId] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((state: RootState) => state.auth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await dispatch(loginDriver({ driverId, password }));
    if (result.meta.requestStatus === "fulfilled") {
      onSuccess?.();

    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        placeholder="Driver ID"
        value={driverId}
        onChange={(e) => setDriverId(e.target.value)}
        required
      />
      <Input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      {error && <div className="text-red-500 text-sm">{error}</div>}
      <Button type="submit" disabled={loading} className="w-full">
        {loading ? "Loading..." : "Login"}
      </Button>
    </form>
  );
};

export default TransportLoginForm;
