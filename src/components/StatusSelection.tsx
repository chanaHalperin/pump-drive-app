import React, { useEffect, useState, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../redux/store/srore";
import { updateTransport } from "../redux/slices/TransportList";
import { useTranslation } from "react-i18next";

interface StatusSelectionProps {
  onClose: () => void;
}

const StatusSelection: React.FC<StatusSelectionProps> = ({ onClose }) => {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();

  const userId = useSelector((state: RootState) => state.user.user?.id);
  const transportId = useSelector((state: RootState) => state.user.user?.transportId);
  const statuses = useSelector((state: RootState) => state.status.statuses);
  const transports = useSelector((state: RootState) => state.transports.transportList);

  const [currentStatus, setCurrentStatus] = useState<number | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!transportId || !transports.length) return;
    const transport = transports.find(t => t.id === transportId);
    if (transport) {
      setCurrentStatus(transport.status);
      setSelectedStatus(transport.status);
    } else {
      showToast(t("StatusSelection.errors.transportNotFound"));
    }
  }, [transportId, transports, t]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  }, []);

  const getConflictTransportId = useCallback(
    (status: number): string | null => {
      if (status >= 2 && status <= 5) {
        const conflict = transports.find(
          t => t.driverId === userId && t.id !== transportId && t.status >= 2 && t.status <= 5
        );
        return conflict ? conflict.id : null;
      }
      return null;
    },
    [transports, userId, transportId]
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
      const res = await fetch(`${import.meta.env.VITE_API_URL}/TransportsList/${transportId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: selectedStatus }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        showToast(t("StatusSelection.errors.server", { status: res.status, error: errorText }));
        return;
      }

      const updated = transports.find(t => t.id === transportId);
      if (!updated) {
        showToast(t("StatusSelection.errors.localTransportNotFound"));
        return;
      }

      dispatch(updateTransport({
        ...updated,
        status: selectedStatus,
        id: String(updated.id),
        driverId: updated.driverId ? String(updated.driverId) : "",
      }));

      showToast(t("StatusSelection.messages.statusUpdated"));
      setTimeout(onClose, 2000);

    } catch (err: unknown) {
      console.error("Update failed:", err);
      showToast(err instanceof Error ? err.message : t("StatusSelection.errors.unknown"));
    }
  };

  if (!transports.length) return <div className="p-4">{t("StatusSelection.messages.loadingData")}</div>;
  if (currentStatus === null) return <div className="p-4">{t("StatusSelection.messages.loading")}</div>;


  return (
    <div
      dir={i18n.language === 'he' ? 'rtl' : 'ltr'}
      className="w-full min-h-screen bg-white py-6 px-4 sm:px-6 md:px-8"
    >
      <div className="max-w-screen-sm mx-auto">
        <h3 className="text-center text-2xl font-semibold text-gray-800 mb-6 flex items-center justify-center gap-2">
          <span className="tracking-wide">{t("StatusSelection.title.manageStatus")}</span>
        </h3>

        <ul className="space-y-2">
          {statuses.map(status => {
            const isCurrent = status.code === currentStatus;
            const isNext = status.code === currentStatus + 1;
            const isPast = status.code < currentStatus;
            const isFuture = status.code > currentStatus + 1;

            const conflict = isNext ? getConflictTransportId(status.code) : null;
            const isBlocked = isNext && !!conflict;

            let classes = "px-4 py-2 rounded-lg border transition-all font-semibold flex justify-between items-center";

            if (isCurrent) {
              classes += " bg-green-700 text-white border-green-700";
            } else if (isNext && !isBlocked) {
              classes += " bg-green-200 hover:bg-green-300 cursor-pointer border-green-300";
            } else if (isBlocked) {
              classes += " bg-yellow-100 border-yellow-300 text-yellow-800 cursor-not-allowed";
            } else if (isPast) {
              classes += " bg-green-100 opacity-60 cursor-not-allowed border-green-200";
            } else if (isFuture) {
              classes += " bg-green-50 text-gray-500 cursor-not-allowed border-green-100";
            }

            return (
              <li
                key={status.code}
                className={classes}
                onClick={() => isNext && !isBlocked && handleStatusClick(status.code)}
              >
                {t(`StatusSelection.statuses.${status.code}`)}
                {isBlocked && (
                  <span className="text-sm italic">⛔ {t("StatusSelection.errors.conflict")}</span>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-6 flex flex-col sm:flex-row justify-center items-center gap-4">
          <button
            className="bg-green-400 hover:bg-green-500 text-white font-semibold px-6 py-2 rounded-lg disabled:opacity-50 flex items-center gap-2 w-full sm:w-auto text-center"
            onClick={handleUpdate}
            disabled={selectedStatus === currentStatus || selectedStatus === null}
          >
            💾 {t("StatusSelection.buttons.updateStatus")}
          </button>
          <button
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-6 py-2 rounded-lg flex items-center gap-2 w-full sm:w-auto text-center"
            onClick={onClose}
          >
            ❌ {t("StatusSelection.buttons.back")}
          </button>
        </div>

        {toastMessage && (
          <div className="fixed bottom-4 right-4 max-w-xs bg-gradient-to-r from-green-500 to-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg z-50 animate-fade-in-out flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10c0 4.418-3.582 8-8 8s-8-3.582-8-8 3.582-8 8-8 8 3.582 8 8zm-7-4a1 1 0 10-2 0v5a1 1 0 002 0V6zm0 7a1 1 0 10-2 0 1 1 0 002 0z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-medium">{toastMessage}</span>
          </div>
        )}
      </div>
      <button
        onClick={() => i18n.changeLanguage('en')}
        className="border border-gray-300 rounded px-4 py-2 text-sm"
      >
        Switch to English
      </button>
    </div>
  );
};

export default StatusSelection;