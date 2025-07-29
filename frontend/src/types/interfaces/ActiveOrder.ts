import type { Transport } from "./transport";

export interface ActiveOrder {
    activeOrder: Transport | null;
    justLogin: false;
}
