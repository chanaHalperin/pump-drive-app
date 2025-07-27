import React from "react";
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
  
  const { selectedFilter, selectedDates } = useSelector(
    (state: RootState) => state.transportFilter
  );
  const currentUser = useSelector((state: RootState) => state.user.user);
  
  const [transports, setTransports] = useState<Delivery[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const normalizeDate = (date: Date | string): Date => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  const getFilteredTransports = useMemo(() => {
    let filtered = transports;

    if (currentUser?.id) {
      filtered = filtered.filter(item => item.driverId === currentUser.id);
    }

    const today = normalizeDate(new Date());
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    switch (selectedFilter) {
      case STATUS_MAP.today:
        return filtered.filter(item => 
          normalizeDate(item.date).getTime() === today.getTime()
        );
      
      case STATUS_MAP.tomorrow:
        return filtered.filter(item => 
          normalizeDate(item.date).getTime() === tomorrow.getTime()
        );
      
      case STATUS_MAP.open:
        return filtered.filter(item => item.status !== 6);
      
      case STATUS_MAP.archive:
        filtered = filtered.filter(item => item.status === 6);
        
        if (selectedDates?.start) {
          const startDate = normalizeDate(selectedDates.start);
          const endDate = selectedDates.end ? normalizeDate(selectedDates.end) : startDate;
          
          filtered = filtered.filter(item => {
            const itemDate = normalizeDate(item.date);
            return itemDate >= startDate && itemDate <= endDate;
          });
        }
        return filtered;
      
      default:
        return filtered;
    }
  }, [transports, currentUser?.id, selectedFilter, selectedDates]);

  const fetchTransports = useCallback(async () => {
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
      setError(err instanceof Error ? err.message : t('TransportsList.ErrorMessage.error_unexpected'));
      setTransports([]);
    } finally {
      setLoading(false);
    }
  }, [currentUser?.transportId, t]);

  useEffect(() => {
    fetchTransports();
  }, [fetchTransports]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <>
      <OptionBar
        selectedFilter={selectedFilter}
        setSelectedFilter={(filter) => dispatch(setSelectedFilter(filter))}
      />
      
      {selectedFilter === STATUS_MAP.archive && <TransportDatePicker />}
      
      {getFilteredTransports.length > 0 ? (
        <ul>
          {getFilteredTransports.map((item) => (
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