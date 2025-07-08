import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import DeliveryItem from "./DeliveryCard";
import Loading from "../Loading";
import { NoTransports } from "../NoTransports";
import ErrorMessage from "./ErrorMessage";
import TransportDatePicker from "./TransportDatePicker";

const TransportList = () => {
    const { t } = useTranslation();
    const status = useSelector((state: any) => state.options.status);

    const [filtered, setFiltered] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchAndFilterTransports = async () => {
        setLoading(true);
        setError(null);

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/transportsList`);
            if (!res.ok) {
                if (res.status === 404) setError(t('error_not_found'));
                else if (res.status === 401) setError(t('error_unauthorized'));
                else if (res.status === 500) setError(t('error_server'));
                else setError(t('error_unexpected'));
                return;
            }

            let data;
            try {
                data = await res.json();
            } catch {
                setError(t('error_parse'));
                return;
            }

            if (!Array.isArray(data)) {
                setError(t('error_format', 'הפורמט שהתקבל מהשרת אינו תקין'));
                return;
            }

            const today = new Date().toISOString().split("T")[0];

            if (status === "today") {
                const result = data.filter((item: any) => {
                    const d = item.date || item.SupplyDate;
                    return d?.startsWith(today);
                });
                setFiltered(result);
            } else if (status === "opens") {
                const result = data.filter((item: any) => item.status >= 2 && item.status < 5);
                setFiltered(result);
            } else if (status === "archive") {
                const result = data.filter((item: any) => {
                    const d = item.date || item.SupplyDate;
                    return d && d < today;
                });
                setFiltered(result);
            } else {
                setFiltered(data); // fallback
            }

        } catch (err: any) {
            if (err.name === "TypeError" && err.message.includes("Failed to fetch")) {
                setError(t('error_network'));
            } else {
                setError(err?.message || t('error_loading'));
            }
            setFiltered([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAndFilterTransports();
    }, [status]);

    if (loading) return <Loading />;
    if (error) return <ErrorMessage message={error} onRetry={fetchAndFilterTransports} />;

    return (
        <>
            <TransportDatePicker />
            {filtered.length > 0 ? (
                <ul>
                    {filtered.map((item: any, idx: number) => (
                        <DeliveryItem key={item.id || idx} delivery={item} />
                    ))}
                </ul>
            ) : (
                <NoTransports onRefresh={fetchAndFilterTransports} />
            )}
        </>
    );
};

export default TransportList;
