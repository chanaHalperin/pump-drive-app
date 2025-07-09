import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Loading from "../Loading";
import { NoTransports } from "../NoTransports";
import TransportDatePicker from "../TransportDateFilter/TransportDatePicker";
import ErrorMessage from "./ErrorMessage";
import DeliveryCard from "../DeliveryCard";
import type { Delivery } from '../..//types/interfaces/IDeliveryCard';

interface RootState {
    options: {
        status: 'today' | 'opens' | 'archive';
    };
}

const TransportList = () => {
    const state = useSelector((state: RootState) => state.options.status);
    const [filtered, setFiltered] = useState<Delivery[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchAndFilterTransports = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/transportsList`);
            if (!res.ok) throw new Error("Failed to fetch transports");

            const data: Delivery[] = await res.json();

            const today = new Date().toISOString().split("T")[0];

            if (state === "today") {
                const filtered = data.filter((item) => {
                    const itemDate = new Date(item.date).toISOString().split("T")[0];
                    return itemDate === today;
                });
                console.log("Today filtered:", filtered);
                setFiltered(filtered);
            } else if (state === "opens") {
                const filtered = data.filter((item) => item.status >= 2 && item.status < 5);
                console.log("Opens filtered:", filtered);
                setFiltered(filtered);
            } else if (state === "archive") {
                const filtered = data.filter((item) => {
                    const itemDate = new Date(item.date).toISOString().split("T")[0];
                    return itemDate < today;
                });
                console.log("Archive filtered:", filtered);
                setFiltered(filtered);
            }
        } catch (error) {
            setError(error instanceof Error ? error.message : "An unexpected error occurred");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAndFilterTransports();
    }, [state]);

    if (loading) {
        return <Loading />;
    }
    if (error) {
        return <ErrorMessage message={error} />;
    }

    return (
        <>
            <TransportDatePicker />
            {filtered.length > 0 ? (
                <ul>
                    {filtered.map((item) => (
                        <DeliveryCard key={item.id} delivery={item} />
                    ))}
                </ul>
            ) : (
                <NoTransports onRefresh={fetchAndFilterTransports} />
            )}
        </>
    );
};

export default TransportList;
