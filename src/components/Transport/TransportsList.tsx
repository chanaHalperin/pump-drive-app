import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getDriverTransportList } from "../../services/api/Mock";
import type { Delivery } from "../../types/interfaces/DeliveryCard";
import type { RootState } from "../../redux/store/srore";
import DeliveryCard from "../DeliveryCard";
import ErrorMessage from "../ErrorMessage";
import Loading from "../Loading";
import { NoTransports } from "../NoTransports";
import TransportDatePicker from "../TransportDateFilter/TransportDatePicker";
import OptionBar from "../../components/OptionBar/OptionBar";
import { setSelectedFilter } from "../../redux/slices/TransportSelectedDates";
// import type { FilterType } from "../../types/interfaces/transport";


const STATUS_MAP = {
  open: "open",
  archive: "archive",
  today: "today",
  tomorrow: "tomorrow",
} as const;


const TransportsList = () => {
  const dispatch = useDispatch();
  const selectedFilter = useSelector(
    (state: RootState) => state.transportFilter.selectedFilter
  );
  const selectedDates = useSelector(
    (state: RootState) => state.transportFilter.selectedDates
  );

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
      const res = await getDriverTransportList(/* driverId omitted */ undefined as any);
      if (res.status !== 200) {
        setError("ארעה שגיאה בעת קבלת הנתונים");
        setLoading(false);
        return;
      }

      const data: Delivery[] = res.data;
      const today = normalizeDate(new Date());
      const tomorrow = normalizeDate(new Date(new Date().setDate(today.getDate() + 1)));

      let filtered = data; // לא מסננים לפי driverId כרגע
      console.log("Raw data:", data);
      console.log("Selected Filter:", selectedFilter);
      console.log("Selected Dates:", selectedDates);


      if (selectedFilter === STATUS_MAP.today) {
        filtered = filtered.filter(
          (item) => normalizeDate(new Date(item.date)).getTime() === today.getTime()
        );
        console.log("Filtered for today:", filtered);
      } else if (selectedFilter === STATUS_MAP.tomorrow) {
        filtered = filtered.filter(
          (item) => normalizeDate(new Date(item.date)).getTime() === tomorrow.getTime()
        );
        console.log("Filtered for tomorrow:", filtered);
      } else if (selectedFilter === STATUS_MAP.open) {
        filtered = filtered.filter((item) => item.status === STATUS_MAP.open);
        console.log("Filtered for open:", filtered);
      } else if (selectedFilter === STATUS_MAP.archive && selectedDates?.start) {
        const start = normalizeDate(new Date(selectedDates.start));
        const end = selectedDates.end
          ? normalizeDate(new Date(selectedDates.end))
          : start;

        filtered = filtered
          .filter((item) => item.status === STATUS_MAP.archive)
          .filter((item) => {
            const deliveryDate = normalizeDate(new Date(item.date));
            return deliveryDate >= start && deliveryDate <= end;
          });
      }

      setFiltered(filtered);
      setError(null);
    } catch (error) {
      setError(error instanceof Error ? error.message : "ארעה שגיאה בלתי צפויה");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAndFilterTransports();
  }, [selectedFilter, selectedDates]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  console.log("selectedFilter:", selectedFilter);
  return (
    <>
      <OptionBar
        selectedFilter={selectedFilter}
        setSelectedFilter={(filter) => dispatch(setSelectedFilter(filter))}
      />
      {selectedFilter === STATUS_MAP.archive && <TransportDatePicker />}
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
