import { useCallback, useEffect, useMemo, useState } from "react";

import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";

import OptionBar from "../../components/option-bar/OptionBar";
import TransportDatePicker from "../../components/transport-date-filter/TransportDatePicker";
import { setSelectedFilter } from "../../redux/slices/TransportSelectedDates";
import type { RootState } from "../../redux/store/store";
import { getDriverTransportList } from "../../services/api/Mock";
import { STATUS_MAP } from "../../types/enums/status";
import type { Delivery } from "../../types/interfaces/DeliveryCard";
import DeliveryCard from "../DeliveryCard";
import ErrorMessage from "../ErrorMessage";
import Loading from "../Loading";
import { NoTransports } from "../NoTransports";

const normalizeDate = (date: Date | string): Date => {
    const d = new Date(date);
    d.setHours(0, 0, 0, 0);
    return d;
};

const filterByDriver = (
    transports: Delivery[],
    userId?: string,
): Delivery[] => {
    return userId
        ? transports.filter((t) => t.driverId === userId)
        : transports;
};

const filterByToday = (transports: Delivery[]): Delivery[] => {
    const today = normalizeDate(new Date());
    return transports.filter(
        (t) => normalizeDate(t.date).getTime() === today.getTime(),
    );
};

const filterByTomorrow = (transports: Delivery[]): Delivery[] => {
    const tomorrow = new Date(
        normalizeDate(new Date()).getTime() + 24 * 60 * 60 * 1000,
    );
    return transports.filter(
        (t) => normalizeDate(t.date).getTime() === tomorrow.getTime(),
    );
};

const filterByOpen = (transports: Delivery[]): Delivery[] => {
    return transports.filter((t) => t.status !== 6);
};

const filterByDateRange = (
    transports: Delivery[],
    dates?: { start?: string | Date | null; end?: string | Date | null },
): Delivery[] => {
    if (!dates?.start) return transports;

    const start = normalizeDate(dates.start);
    const end = dates.end ? normalizeDate(dates.end) : start;

    return transports.filter((t) => {
        const itemDate = normalizeDate(t.date);
        return itemDate >= start && itemDate <= end;
    });
};

const filterByArchive = (
    transports: Delivery[],
    dates?: { start?: string | Date | null; end?: string | Date | null },
): Delivery[] => {
    const archived = transports.filter((t) => t.status === 6);
    return filterByDateRange(archived, dates);
};

const filterTransports = (
    transports: Delivery[],
    userId: string | undefined,
    filter: string,
    dates: { start?: string | Date | null; end?: string | Date | null } | null,
): Delivery[] => {
    const byDriver = filterByDriver(transports, userId);

    switch (filter) {
        case STATUS_MAP.today:
            return filterByToday(byDriver);
        case STATUS_MAP.tomorrow:
            return filterByTomorrow(byDriver);
        case STATUS_MAP.open:
            return filterByOpen(byDriver);
        case STATUS_MAP.archive:
            return filterByArchive(byDriver, dates || undefined);
        default:
            return byDriver;
    }
};

const TransportsList = () => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const { selectedFilter, selectedDates } = useSelector(
        (state: RootState) => state.transportFilter,
    );
    const currentUser = useSelector((state: RootState) => state.user.user);

    const [transports, setTransports] = useState<Delivery[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const filteredTransports = useMemo(
        () =>
            filterTransports(
                transports,
                currentUser?.id,
                selectedFilter,
                selectedDates,
            ),
        [transports, currentUser?.id, selectedFilter, selectedDates],
    );

    const fetchTransports = useCallback(async () => {
        setLoading(true);

        if (!currentUser?.transportId) {
            setTransports([]);
            return;
        }

        setError(null);

        try {
            const res = await getDriverTransportList(currentUser.transportId);
            if (res.status !== 200)
                throw new Error(t("TransportsList.ErrorMessage.error_loading"));
            setTransports(res.data);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : t("TransportsList.ErrorMessage.error_unexpected"),
            );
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
                setSelectedFilter={(filter) =>
                    dispatch(setSelectedFilter(filter))
                }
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
