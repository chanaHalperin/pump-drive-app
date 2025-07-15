import React, { useEffect, useState } from "react";

import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import type { RootState } from "../../redux/store/srore";
import type { Pump, Transport } from "../../types/interfaces/updateTransport";
import Loading from "../Loading";

const UpdateTransport: React.FC = () => {
  const id = useSelector((state: RootState) => state.transport.id);
  const [transport, setTransport] = useState<Transport | null>(null);
  const [pumps, setPumps] = useState<Pump[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const { t } = useTranslation("");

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
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("Unknown error occurred");
      }
    } finally {
      setSaving(false);
    }
  };

  if (!transport) return <Loading />;
  if (saving) return <Loading />;
  if (error) return <div className="text-red-500 text-center p-4">{error}</div>;

  return (
    <div className="max-w-md mx-auto p-4 bg-white shadow-md rounded-lg border border-gray-200 mt-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2 text-center">
        {t("UpdateTransport.title")}
      </h2>

      <div className="grid grid-cols-1 gap-3">
        <label className="flex flex-col text-sm">
          <span className="mb-1 text-gray-700">
            {t("UpdateTransport.quantity")}
          </span>
          <input
            type="number"
            value={transport.quantity}
            onChange={(e) => handleChange("quantity", Number(e.target.value))}
            className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>

        <label className="flex flex-col text-sm">
          <span className="mb-1 text-gray-700">
            {t("UpdateTransport.pump")}
          </span>
          <select
            value={transport.pump}
            onChange={(e) => handleChange("pump", e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">{t("UpdateTransport.selectPump")}</option>
            {pumps.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col text-sm">
          <span className="mb-1 text-gray-700">
            {t("UpdateTransport.rubberHose")}
          </span>
          <input
            type="text"
            value={transport.rubberHose}
            onChange={(e) => handleChange("rubberHose", e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>

        <label className="flex flex-col text-sm">
          <span className="mb-1 text-gray-700">
            {t("UpdateTransport.waiting")}
          </span>
          <input
            type="text"
            value={transport.waiting}
            onChange={(e) => handleChange("waiting", e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>

        <label className="flex flex-col text-sm">
          <span className="mb-1 text-gray-700">
            {t("UpdateTransport.transfer")}
          </span>
          <input
            type="text"
            value={transport.transfer}
            onChange={(e) => handleChange("transfer", e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>

        <label className="flex flex-col text-sm">
          <span className="mb-1 text-gray-700">
            {t("UpdateTransport.vibrationAmount")}
          </span>
          <input
            type="text"
            value={transport.vibrationAmount}
            onChange={(e) => handleChange("vibrationAmount", e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </label>

        <label className="flex flex-col text-sm">
          <span className="mb-1 text-gray-700">
            {t("UpdateTransport.driverNotes")}
          </span>
          <textarea
            value={transport.driverNotes}
            onChange={(e) => handleChange("driverNotes", e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={2}
          />
        </label>

        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-blue-600 text-white font-semibold py-2 rounded-md hover:bg-blue-700 transition disabled:opacity-50"
        >
          {saving ? t("UpdateTransport.saving") : t("UpdateTransport.save")}
        </button>
      </div>
    </div>
  );
};

export default UpdateTransport;
