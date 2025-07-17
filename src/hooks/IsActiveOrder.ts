import { setActiveOrder } from "../redux/slices/ActiveOrder";
import type { AppDispatch, RootState } from "../redux/store/srore";

export const setActiveOrderAfterLogin = (
  dispatch: AppDispatch,
  getState: () => RootState,
) => {
  const state = getState();
  const userId = state.user.user?.id;
  const transportList = state.transports.transportList;

  if (!userId) return;

  const activeTransport = transportList.find(
    (t) => t.driverId === userId && t.statusId >= 2 && t.statusId <= 6,
  );
  if (activeTransport) {
    dispatch(setActiveOrder(activeTransport));
  }
};
