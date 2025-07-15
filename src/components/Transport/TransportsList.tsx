import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Loading from "../Loading";
import { NoTransports } from "../NoTransports";
import TransportDatePicker from "../TransportDateFilter/TransportDatePicker";
import ErrorMessage from "../ErrorMessage";
import DeliveryCard from "../DeliveryCard";
import type { Delivery } from '../..//types/interfaces/IDeliveryCard';
import type { RootState } from "../../types/interfaces/TransportList";
import filterData from "../../utils/filterData";
import { getDriverTransportList } from "../../services/api/Mock";

const TransportList = () => {
    const state = useSelector((state: RootState) => state.options.status);
    const [filtered, setFiltered] = useState<Delivery[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const fetchAndFilterTransports = async () => {
        setLoading(true);
        try {
            const res = await getDriverTransportList();
            if (res.status !== 200) {
                setError("Failed to fetch transports");
                return;
            }
            const data: Delivery[] = res.data;
            const filtered = filterData(state, data);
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
