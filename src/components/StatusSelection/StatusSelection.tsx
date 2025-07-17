import React, { useCallback, useEffect, useState } from "react";

import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateTransport } from "../../redux/slices/TransportList";
import { setActiveOrder, clearActiveOrder } from "../../redux/slices/ActiveOrder"
import type { RootState } from "../../redux/store/srore";
import StatusList from "./StatusList";
import Toast from "./Toast";

interface StatusSelectionProps {
  onClose: () => void;
}

const StatusSelection: React.FC<StatusSelectionProps> = ({ onClose }) => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const navigation = useNavigate();
  const userId = useSelector((s: RootState) => s.user.user?.id);
  const transportId = useSelector((s: RootState) => s.user.user?.transportId);
  const statuses = useSelector((s: RootState) => s.status.statuses);
  const transports = useSelector((s: RootState) => s.transports.transportList);

  const [currentStatus, setCurrentStatus] = useState<number | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!transportId || !transports.length) return;
    const transport = transports.find((t) => t.id === transportId);
    setCurrentStatus(transport!.statusId);
    setSelectedStatus(transport!.statusId);
  }, [transportId, transports, t]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  }, []);

  const getConflictTransportId = useCallback(
    (status: number): string | null => {
      if (status >= 2 && status <= 5) {
        const conflict = transports.find(
          (t) =>
            t.driverId === userId &&
            t.id !== transportId &&
            t.statusId >= 2 &&
            t.statusId <= 5,
        );
        return conflict ? conflict.id : null;
      }
      return null;
    },
    [transports, userId, transportId],
  );

  const handleStatusClick = (status: number) => {
    if (currentStatus === null) return;
    if (status < currentStatus || status !== currentStatus + 1) return;

    const conflict = getConflictTransportId(status);
    if (conflict) {
      showToast(t("StatusSelection.errors.conflict"));
      return;
    }

    setSelectedStatus(status);
  };

  const handleUpdate = async () => {
    if (selectedStatus === null || transportId === undefined) {
      showToast(t("StatusSelection.errors.invalidSelection"));
      return;
    }

    try {
      const res = await fetch(
        `${import.meta.env.VITE_API_URL}/drivers_api_pumps_driver-transport-list/${transportId}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: selectedStatus }),
        },
      );

      if (!res.ok) {
        const errorText = await res.text();
        showToast(
          t("StatusSelection.errors.server", {
            status: res.status,
            error: errorText,
          }),
        );
        return;
      }

      const updated = transports.find((t) => t.id === transportId)!;
      dispatch(
        updateTransport({
          statusId: selectedStatus,
          id: String(updated.id)
        }),
      );

      if (selectedStatus === 2)
      {
        dispatch(setActiveOrder(updated));
        navigation("/map-tracking");
      }
      else if (selectedStatus === 3) 
        dispatch(clearActiveOrder());    

      showToast(t("StatusSelection.messages.statusUpdated"));
      setTimeout(onClose, 2000);
    } catch (err: unknown) {
      console.error("Update failed:", err);
      showToast(
        err instanceof Error
          ? err.message
          : t("StatusSelection.errors.unknown"),
      );
    }
  };

  if (!transports.length)
    return (
      <div className="p-4">{t("StatusSelection.messages.loadingData")}</div>
    );
  if (currentStatus === null)
    return <div className="p-4">{t("StatusSelection.messages.loading")}</div>;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50"
      dir={i18n.language === "he" ? "rtl" : "ltr"}
    >
      <div className="bg-white p-8 rounded-xl shadow-[0_10px_25px_rgba(0,0,0,0.1)] border border-gray-200 relative w-full max-w-md">
        <h3 className="text-center text-2xl font-semibold text-gray-800 mb-4">
          {t("StatusSelection.title.manageStatus")}
        </h3>

        <StatusList
          statuses={statuses}
          currentStatus={currentStatus}
          onStatusClick={handleStatusClick}
        />

        <div className="mt-6 flex justify-center gap-4">
          <button
            onClick={handleUpdate}
            disabled={
              selectedStatus === currentStatus || selectedStatus === null
            }
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-5 py-2 rounded-lg disabled:opacity-50"
          >
            💾 {t("StatusSelection.buttons.updateStatus")}
          </button>
          <button
            onClick={onClose}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-5 py-2 rounded-lg"
          >
            ↪️ {t("StatusSelection.buttons.back")}
          </button>
        </div>

        {toastMessage && <Toast message={toastMessage} parentRelative />}
      </div>
    </div>
  );
};

export default StatusSelection;
