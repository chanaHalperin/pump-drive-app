import { setActiveOrder } from "../redux/slices/ActiveOrder";
import type { AppDispatch, RootState } from "../redux/store/store";

export const IsActiveOrder = (
    dispatch: AppDispatch,
    getState: () => RootState,
) => {
    const state = getState();
    const userId = state.user.user?.id;
    const driverTransportList = state.transport.driverTransportList;

    if (!userId) return;

    const activeTransport = driverTransportList.find(
        (t) => t.driverId === userId && t.statusId == 2,
    );
    if (activeTransport) {
        dispatch(setActiveOrder(activeTransport));
    }
};
