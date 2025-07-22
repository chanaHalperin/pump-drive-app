import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getDriverTransportList } from "../../services/api/Mock";
import type { Delivery } from "../../types/interfaces/DeliveryCard";
import type { RootState } from "../../types/interfaces/transport";
import DeliveryCard from "../DeliveryCard";
import ErrorMessage from "../ErrorMessage";
import Loading from "../Loading";
import { NoTransports } from "../NoTransports";
import TransportDatePicker from "../TransportDateFilter/TransportDatePicker";

const TransportsList = () => {
  const state = useSelector((state: RootState) => state.transport.status);
  const selectedDates = useSelector((state: RootState) => state.transportFilter.selectedDates);

  const [filtered, setFiltered] = useState<Delivery[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const normalizeDate = (date: Date) => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  const fetchAndFilterTransports = async () => {
    setLoading(true);
    try {
      const res = await getDriverTransportList();
      console.log("✅ Response object:", res);
      console.log("✅ Response data:", res.data);
  
      if (res.status !== 200) {
        setError("Failed to fetch transports");
        return;
      }
  
      const data: Delivery[] = res.data;
      let filtered = data; // ✅ מציגים הכול כברירת מחדל
      console.log("🗓 selectedDates", selectedDates);
      console.log("📅 תאריכים לפני סינון:", data.map(item => item.date));

      if (selectedDates?.start) {
        const start = normalizeDate(new Date(selectedDates.start));
        const end = selectedDates.end
          ? normalizeDate(new Date(selectedDates.end))
          : start;
      
        filtered = filtered.filter((item) => {
          const deliveryDate = normalizeDate(new Date(item.date));
          return deliveryDate >= start && deliveryDate <= end;
        });
      }
  
      console.log("✅ Final filtered result to display:", filtered);
      setFiltered(filtered);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "An unexpected error occurred"
      );
    } finally {
      setLoading(false);
    }
  };
  

  useEffect(() => {
    fetchAndFilterTransports();
  }, [state, selectedDates]);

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

export default TransportsList;
