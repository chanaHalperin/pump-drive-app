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
import {STATUS_MAP} from "../../types/enums/status";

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
        
    return item >= startDate && item <= endDate;
  };

  const fetchAndFilterTransports = async () => {
    setLoading(true);
    try {      const res = await getDriverTransportList(currentUser?.transportId);

      if (res.status !== 200) {
        setError("ארעה שגיאה בעת קבלת הנתונים");
        setLoading(false);
        return;
      }

      const data: Delivery[] = res.data;

      let filtered = data;
      if (currentUser?.id) {
        filtered = filtered.filter((item) => {
          const match = item.driverId === currentUser.id;
          if (!match) {
            console.log(`[Filter: driver] Excluding item id=${item.id}, driverId=${item.driverId} (looking for ${currentUser.id})`);
          } else {
            console.log(`[Filter: driver] Including item id=${item.id}, driverId=${item.driverId}`);
          }
          return match;
        });
      }

      if (selectedFilter === STATUS_MAP.today) {
        const today = normalizeDate(new Date());
        filtered = filtered.filter((item) => {
          const itemDate = normalizeDate(item.date);
          const match = itemDate.getTime() === today.getTime();
          if (match) console.log(`[Filter: today] Found match: ${item.id}`);
          return match;
        });
        
      } else if (selectedFilter === STATUS_MAP.tomorrow) {
        const tomorrow = normalizeDate(new Date());
        tomorrow.setDate(tomorrow.getDate() + 1);
        filtered = filtered.filter((item) => {
          const itemDate = normalizeDate(item.date);
          const match = itemDate.getTime() === tomorrow.getTime();
          if (match) console.log(`[Filter: tomorrow] Found match: ${item.id}`);
          return match;
        });
        
      } else if (selectedFilter === STATUS_MAP.open) {
        filtered = filtered.filter((item) => {
          const isOpen = item.status !== 6;
          if (!isOpen) {
            console.log(`[Filter: open] Excluding item id=${item.id} with status=6 (archived)`);
          }
          return isOpen;
        });
        
      } else if (selectedFilter === STATUS_MAP.archive) {
        filtered = filtered.filter((item) => item.status === 6);
        
        if (selectedDates?.start) {
          filtered = filtered.filter((item) => {
            const inRange = isDateInRange(item.date, selectedDates.start!, selectedDates.end);
            if (!inRange) {
            }
            return inRange;
          });
        } else {
        }
        
      } else {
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