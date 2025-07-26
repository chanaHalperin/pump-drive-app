import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { getDriverTransportList } from "../../services/api/Mock";
import type { Delivery } from "../../types/interfaces/DeliveryCard";
import type { RootState } from "../../redux/store/store";
import DeliveryCard from "../DeliveryCard";
import ErrorMessage from "../ErrorMessage";
import Loading from "../Loading";
import { NoTransports } from "../NoTransports";
import TransportDatePicker from "../../components/transport-date-filter/TransportDatePicker";
import OptionBar from "../../components/option-bar/OptionBar";
import { setSelectedFilter } from "../../redux/slices/TransportSelectedDates";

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
  const currentUser = useSelector(
    (state: RootState) => state.user.user
  );
  
  const [filtered, setFiltered] = useState<Delivery[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const normalizeDate = (date: Date | string) => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
  };
  const isDateInRange = (itemDate: Date | string, start: string, end?: string | null) => {
    const item = normalizeDate(itemDate);
    const startDate = normalizeDate(start);
    const endDate = end ? normalizeDate(end) : startDate;
    
    console.log(`[Date Range Check] Item: ${item.toISOString().split('T')[0]}, Start: ${startDate.toISOString().split('T')[0]}, End: ${endDate.toISOString().split('T')[0]}`);
    
    return item >= startDate && item <= endDate;
  };

  const fetchAndFilterTransports = async () => {
    setLoading(true);
    try {      const res = await getDriverTransportList(currentUser?.transportId);

      console.group("[TransportsList] fetchAndFilterTransports start");
      console.log("Response status:", res.status);
      console.log("Current user:", currentUser);
      console.log("Transport ID:", currentUser?.transportId);

      if (res.status !== 200) {
        console.error("[TransportsList] Server error, status:", res.status);
        setError("ארעה שגיאה בעת קבלת הנתונים");
        setLoading(false);
        return;
      }

      const data: Delivery[] = res.data;

      console.log("Raw data received:", data.length, "items");
      console.log("First item example:", data[0]);
      console.log("Selected filter:", selectedFilter);
      console.log("Selected dates:", selectedDates);

      let filtered = data;
      if (currentUser?.id) {
        const originalCount = filtered.length;
        filtered = filtered.filter((item) => {
          const match = item.driverId === currentUser.id;
          if (!match) {
            console.log(`[Filter: driver] Excluding item id=${item.id}, driverId=${item.driverId} (looking for ${currentUser.id})`);
          } else {
            console.log(`[Filter: driver] Including item id=${item.id}, driverId=${item.driverId}`);
          }
          return match;
        });
        console.log(`[Filter: driver] After driver filter: ${filtered.length}/${originalCount}`);
      }

      if (selectedFilter === STATUS_MAP.today) {
        const today = normalizeDate(new Date());
        filtered = filtered.filter((item) => {
          const itemDate = normalizeDate(item.date);
          const match = itemDate.getTime() === today.getTime();
          if (match) console.log(`[Filter: today] Found match: ${item.id}`);
          return match;
        });
        console.log(`[Filter: today] Count after filter: ${filtered.length}`);
        
      } else if (selectedFilter === STATUS_MAP.tomorrow) {
        const tomorrow = normalizeDate(new Date());
        tomorrow.setDate(tomorrow.getDate() + 1);
        filtered = filtered.filter((item) => {
          const itemDate = normalizeDate(item.date);
          const match = itemDate.getTime() === tomorrow.getTime();
          if (match) console.log(`[Filter: tomorrow] Found match: ${item.id}`);
          return match;
        });
        console.log(`[Filter: tomorrow] Count after filter: ${filtered.length}`);
        
      } else if (selectedFilter === STATUS_MAP.open) {
        filtered = filtered.filter((item) => {
          const isOpen = item.status !== 6;
          if (!isOpen) {
            console.log(`[Filter: open] Excluding item id=${item.id} with status=6 (archived)`);
          }
          return isOpen;
        });
        console.log(`[Filter: open] Count after filter: ${filtered.length}`);
        
      } else if (selectedFilter === STATUS_MAP.archive) {
        filtered = filtered.filter((item) => item.status === 6);
        console.log(`[Filter: archive] Items with status=6: ${filtered.length}`);
        
        if (selectedDates?.start) {
          const originalCount = filtered.length;
          filtered = filtered.filter((item) => {
            const inRange = isDateInRange(item.date, selectedDates.start!, selectedDates.end);
            if (!inRange) {
              console.log(`[Filter: archive] Excluding item id=${item.id}, date: ${new Date(item.date).toISOString().split('T')[0]}`);
            }
            return inRange;
          });
          console.log(`[Filter: archive] After date filter: ${filtered.length}/${originalCount}`);
        } else {
          console.log("[Filter: archive] No date selected, showing all archived items");
        }
        
      } else {
        console.log("[Filter] No recognized filter selected, showing all items.");
      }

      console.log(`[Final Result] Showing ${filtered.length} items`);
      setFiltered(filtered);
      setError(null);
      console.groupEnd();
    } catch (error) {
      console.error("[TransportsList] Fetch error:", error);
      setError(error instanceof Error ? error.message : "ארעה שגיאה בלתי צפויה");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log("[TransportsList] useEffect triggered");
    if (currentUser?.transportId) {
      fetchAndFilterTransports();
    } else {
      console.warn("[TransportsList] No transportId found, skipping fetch");
      setFiltered([]);
    }
  }, [selectedFilter, selectedDates, currentUser?.transportId]); 

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>
      <OptionBar
        selectedFilter={selectedFilter}
        setSelectedFilter={(filter) => {
          console.log("[TransportsList] OptionBar setSelectedFilter called with:", filter);
          dispatch(setSelectedFilter(filter));
        }}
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