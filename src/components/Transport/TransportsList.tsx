import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Loading from "../Loading";
import { NoTransports } from "../NoTransports";
import TransportDatePicker from "../TransportDateFilter/TransportDatePicker";
import ErrorMessage from "./ErrorMessage";
import DeliveryCard from "../DeliveryCard";
import type { Delivery } from '../..//types/interfaces/IDeliveryCard';
import type { RootState } from "../../types/interfaces/TransportList";

const TransportList = () => {
    const state = useSelector((state: RootState) => state.options.status);
    const [filtered, setFiltered] = useState<Delivery[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchAndFilterTransports = async () => {
        setLoading(true);
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/transportsList`);
            if (!res.ok) setError("Failed to fetch transports");

            const data: Delivery[] = await res.json();

            const today = new Date().toISOString().split("T")[0];

            const filterData = () => {
                switch (state) {
                    case "today":
                        return data.filter((item) => {
                            const itemDate = new Date(item.date).toISOString().split("T")[0];
                            return itemDate === today;
                        });
                    case "opens":
                        return data.filter((item) => item.status >= 2 && item.status < 5);
                    case "archive":
                        return data.filter((item) => {
                            const itemDate = new Date(item.date).toISOString().split("T")[0];
                            return itemDate < today;
                        });
                    default:
                        return [];
                }
            };
            const filtered = filterData();
            setFiltered(filtered);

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
