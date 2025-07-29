import type { Delivery } from "../types/interfaces/DeliveryCard";

const filterData = (state: string, data: Delivery[]) => {
    const today = new Date().toISOString().split("T")[0];
    switch (state) {
        case "today":
            return data.filter((item) => {
                const itemDate = new Date(item.date)
                    .toISOString()
                    .split("T")[0];
                return itemDate === today;
            });
        case "opens":
            return data.filter((item) => item.status >= 2 && item.status < 5);
        case "archive":
            return data.filter((item) => {
                const itemDate = new Date(item.date)
                    .toISOString()
                    .split("T")[0];
                return itemDate < today;
            });
        case "all":
            return data.filter((item) => {
                const itemDate = new Date(item.date)
                    .toISOString()
                    .split("T")[0];
                return itemDate > today;
            });
        default:
            return [];
    }
};
export default filterData;
