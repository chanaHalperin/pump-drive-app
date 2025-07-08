import { useEffect, useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";

import type { Delivery } from "../../types/interfaces/Delivery";
import DeliveryItem from "./DeliveryCard";
import Loading from "../Loading";
import { NoTransports } from "../NoTransports";
import ErrorMessage from "./ErrorMessage";
import TransportDatePicker from "./TransportDatePicker";

interface RootState {
    options: {
        status: "today" | "opens" | "archive" | string;
    };
}

const TransportList = () => {
    const { t } = useTranslation();
    const status = useSelector((state: RootState) => state.options.status);

    const [filtered, setFiltered] = useState<Delivery[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchAndFilterTransports = useCallback(async () => {
        setLoading(true);
        setError(null);

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/transportsList`);

            if (!res.ok) {
                switch (res.status) {
                    case 404:
                        setError(t("error_not_found"));
                        break;
                    case 401:
                        setError(t("error_unauthorized"));
                        break;
                    case 500:
                        setError(t("error_server"));
                        break;
                    default:
                        setError(t("error_unexpected"));
                        break;
                }
                return;
            }

            const data: unknown = await res.json();

            if (!Array.isArray(data)) {
                setError(t("error_format", "הפורמט שהתקבל מהשרת אינו תקין"));
                return;
            }

            const transports = data as Delivery[];
            const today = new Date().toISOString().split("T")[0];

            let result: Delivery[] = [];

            if (status === "today") {
                result = transports.filter((item) => {
                    const d = item.date || item.SupplyDate;
                    return d?.startsWith(today);
                });
            } else if (status === "opens") {
                result = transports.filter((item) => item.status >= 2 && item.status < 5);
            } else if (status === "archive") {
                result = transports.filter((item) => {
                    const d = item.date || item.SupplyDate;
                    return d && d < today;
                });
            } else {
                result = transports;
            }

            setFiltered(result);

        } catch (err: unknown) {
            if (err instanceof TypeError && err.message.includes("Failed to fetch")) {
                setError(t("error_network"));
            } else if (err instanceof Error) {
                setError(err.message || t("error_loading"));
            } else {
                setError(t("error_loading"));
            }
            setFiltered([]);
        } finally {
            setLoading(false);
        }
    }, [status, t]);

    useEffect(() => {
        fetchAndFilterTransports();
    }, [fetchAndFilterTransports]);

    if (loading) return <Loading />;
    if (error) return <ErrorMessage message={error} onRetry={fetchAndFilterTransports} />;

    return (
        <>
            <TransportDatePicker />
            {filtered.length > 0 ? (
                <ul>
                    {filtered.map((item, idx) => (
                        <DeliveryItem key={item.id ?? idx} delivery={item} />
                    ))}
                </ul>
            ) : (
                <NoTransports onRefresh={fetchAndFilterTransports} />
            )}
        </>
    );
};

export default TransportList;
