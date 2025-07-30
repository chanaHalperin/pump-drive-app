import type { DriverTransport } from "./transport";

export interface ActiveOrder {
    activeOrder: DriverTransport | null;
    justLogin: false;
}
