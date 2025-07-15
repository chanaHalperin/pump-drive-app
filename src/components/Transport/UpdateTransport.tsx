import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import type { RootState } from "../../redux/store/srore";
import type { Pump, Transport } from "../../types/interfaces/updateTransport";
import Loading from "../Loading";

import {
  Input,
} from "../../components/ui/input";
import {
  Textarea,
} from "../../components/ui/textarea";
import {
  Button,
} from "../../components/ui/button";
import {
  Label,
} from "../../components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "../../components/ui/select";

const UpdateTransport: React.FC = () => {
  const id = useSelector((state: RootState) => state.transport.id);
  const [transport, setTransport] = useState<Transport | null>(null);
  const [pumps, setPumps] = useState<Pump[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const { t } = useTranslation();
  const navigate = useNavigate();

  useEffect(() => {
    async function loadData() {
      try {
        const [transportRes, pumpsRes] = await Promise.all([
          fetch(`${import.meta.env.VITE_API_URL}/transportsList/${id}`),
          fetch(`${import.meta.env.VITE_API_URL}/pumps`),
        ]);
        if (!transportRes.ok || !pumpsRes.ok)
          throw new Error("Failed to load data");

        const transportData = await transportRes.json();
        const pumpsData = await pumpsRes.json();

        setTransport(transportData);
        setPumps(pumpsData);
      } catch (e: unknown) {
        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError("Unknown error occurred");
        }
      }
    }

    loadData();
  }, [id]);

  const handleChange = (field: keyof Transport, value: string | number) => {
    if (!transport) return;
    setTransport({ ...transport, [field]: value });
  };

  const handleSave = async () => {
    if (!transport) return;
    setSaving(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(transport),
      });

      if (!res.ok) throw new Error("Failed to save transport");
      navigate("/transport");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Unknown error occurred");
    } finally {
      setSaving(false);
    }
  };

  if (!transport) return <Loading />;
  if (saving) return <Loading />;
  if (error) return <div className="text-red-500 text-center p-4">{error}</div>;

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-xl shadow-md space-y-6 mt-6 border border-gray-200">
      <h2 className="text-2xl font-bold text-center text-gray-800 border-b pb-2">
        {t("UpdateTransport.title")}
      </h2>

      <div className="space-y-4">
        {/* Quantity */}
        <div className="grid gap-1.5">
          <Label htmlFor="quantity">{t("UpdateTransport.quantity")}</Label>
          <Input
            id="quantity"
            type="number"
            value={transport.quantity}
            onChange={(e) =>
              handleChange("quantity", Number(e.target.value))
            }
          />
        </div>

        {/* Pump */}
        <div className="grid gap-1.5">
          <Label>{t("UpdateTransport.pump")}</Label>
          <Select
            value={transport.pump}
            onValueChange={(value) => handleChange("pump", value)}
          >
            <SelectTrigger>
              <SelectValue placeholder={t("UpdateTransport.selectPump")} />
            </SelectTrigger>
            <SelectContent>
              {pumps.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Rubber Hose */}
        <div className="grid gap-1.5">
          <Label>{t("UpdateTransport.rubberHose")}</Label>
          <Input
            type="text"
            value={transport.rubberHose}
            onChange={(e) => handleChange("rubberHose", e.target.value)}
          />
        </div>

        {/* Waiting */}
        <div className="grid gap-1.5">
          <Label>{t("UpdateTransport.waiting")}</Label>
          <Input
            type="text"
            value={transport.waiting}
            onChange={(e) => handleChange("waiting", e.target.value)}
          />
        </div>

        {/* Transfer */}
        <div className="grid gap-1.5">
          <Label>{t("UpdateTransport.transfer")}</Label>
          <Input
            type="text"
            value={transport.transfer}
            onChange={(e) => handleChange("transfer", e.target.value)}
          />
        </div>

        {/* Vibration Amount */}
        <div className="grid gap-1.5">
          <Label>{t("UpdateTransport.vibrationAmount")}</Label>
          <Input
            type="text"
            value={transport.vibrationAmount}
            onChange={(e) =>
              handleChange("vibrationAmount", e.target.value)
            }
          />
        </div>

        {/* Driver Notes */}
        <div className="grid gap-1.5">
          <Label>{t("UpdateTransport.driverNotes")}</Label>
          <Textarea
            value={transport.driverNotes}
            onChange={(e) =>
              handleChange("driverNotes", e.target.value)
            }
            rows={2}
          />
        </div>

        {/* Save Button */}
        <Button onClick={handleSave} disabled={saving}>
          {saving
            ? t("UpdateTransport.saving")
            : t("UpdateTransport.save")}
        </Button>
      </div>
    </div>
  );
};

export default UpdateTransport;
