import { useEffect, useState, useCallback, useMemo } from "react";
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
import { STATUS_MAP } from "../../types/enums/status";
import { useTranslation } from "react-i18next";

const TransportsList = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  
  // Selectors
  const { selectedFilter, selectedDates } = useSelector(
    (state: RootState) => state.transportFilter
  );
  const currentUser = useSelector((state: RootState) => state.user.user);
  
  // State
  const [transports, setTransports] = useState<Delivery[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Utility functions
  const normalizeDate = useCallback((date: Date | string): Date => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const isDateInRange = useCallback((
    itemDate: Date | string, 
    start: string, 
    end?: string | null
  ): boolean => {
    const item = normalizeDate(itemDate);
    const startDate = normalizeDate(start);
    const endDate = end ? normalizeDate(end) : startDate;
    return item >= startDate && item <= endDate;
  }, [normalizeDate]);

  // Filter functions
  const filterByUser = useCallback((data: Delivery[]): Delivery[] => {
    if (!currentUser?.id) return data;
    return data.filter(item => item.driverId === currentUser.id);
  }, [currentUser?.id]);

  const filterByToday = useCallback((data: Delivery[]): Delivery[] => {
    const today = normalizeDate(new Date());
    return data.filter(item => {
      const itemDate = normalizeDate(item.date);
      return itemDate.getTime() === today.getTime();
    });
  }, [normalizeDate]);

  const filterByTomorrow = useCallback((data: Delivery[]): Delivery[] => {
    const tomorrow = normalizeDate(new Date());
    tomorrow.setDate(tomorrow.getDate() + 1);
    return data.filter(item => {
      const itemDate = normalizeDate(item.date);
      return itemDate.getTime() === tomorrow.getTime();
    });
  }, [normalizeDate]);

  const filterByOpen = useCallback((data: Delivery[]): Delivery[] => {
    return data.filter(item => item.status !== 6);
  }, []);

  const filterByArchive = useCallback((data: Delivery[]): Delivery[] => {
    let filtered = data.filter(item => item.status === 6);
    
    if (selectedDates?.start) {
      filtered = filtered.filter(item => 
        isDateInRange(item.date, selectedDates.start!, selectedDates.end)
      );
    }
    
    return filtered;
  }, [selectedDates, isDateInRange]);

  // Main filter function
  const applyFilters = useCallback((data: Delivery[]): Delivery[] => {
    // First filter by user
    let filtered = filterByUser(data);
    
    // Then apply status/date filters
    switch (selectedFilter) {
      case STATUS_MAP.today:
        return filterByToday(filtered);
      case STATUS_MAP.tomorrow:
        return filterByTomorrow(filtered);
      case STATUS_MAP.open:
        return filterByOpen(filtered);
      case STATUS_MAP.archive:
        return filterByArchive(filtered);
      default:
        return filtered;
    }
  }, [
    selectedFilter,
    filterByUser,
    filterByToday,
    filterByTomorrow,
    filterByOpen,
    filterByArchive
  ]);

  // Fetch data
  const fetchTransports = useCallback(async (): Promise<void> => {
    if (!currentUser?.transportId) {
      setTransports([]);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await getDriverTransportList(currentUser.transportId);

      if (res.status !== 200) {
        throw new Error(t('TransportsList.ErrorMessage.error_loading'));
      }

      setTransports(res.data);
    } catch (err) {
      const errorMessage = err instanceof Error 
        ? err.message 
        : t('TransportsList.ErrorMessage.error_unexpected');
      setError(errorMessage);
      setTransports([]);
    } finally {
      setLoading(false);
    }
  }, [currentUser?.transportId, t]);

  // Filtered data
  const filteredTransports = useMemo(() => {
    return applyFilters(transports);
  }, [transports, applyFilters]);

  // Event handlers
  const handleFilterChange = useCallback((filter: string) => {
    dispatch(setSelectedFilter(filter));
  }, [dispatch]);

  // Effects
  useEffect(() => {
    fetchTransports();
  }, [fetchTransports]);

  // Render conditions
  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>
      <OptionBar
        selectedFilter={selectedFilter}
        setSelectedFilter={handleFilterChange}
      />
      
      {selectedFilter === STATUS_MAP.archive && <TransportDatePicker />}
      
      {filteredTransports.length > 0 ? (
        <ul>
          {filteredTransports.map((item) => (
            <DeliveryCard key={item.id} delivery={item} />
          ))}
        </ul>
      ) : (
        <NoTransports onRefresh={fetchTransports} />
      )}
    </>
  );
};

export default TransportsList;