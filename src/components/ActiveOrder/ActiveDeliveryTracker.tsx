import { useEffect, useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import useDeliveryTracking from "../../hooks/useActiveDeliveryTracking";
import { updateJustLogin } from "../../redux/slices/ActiveOrder";
import type { RootState } from "../../redux/store/srore";
import ActiveOrderBanner from "../ActiveOrder/ActiveOrderBanner";

const ActiveDeliveryTracker = () => {
  const dispatch = useDispatch();
  const { locationError, clearLocationError } = useDeliveryTracking();
  const activeOrderAfterLogin = useSelector(
    (state: RootState) => state.activeOrder,
  );

  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    if (activeOrderAfterLogin.justLogin && activeOrderAfterLogin.activeOrder) {
      setShowBanner(true);
      const timer = setTimeout(() => {
        setShowBanner(false);
        dispatch(updateJustLogin(false));
      }, 3000);
      return () => clearTimeout(timer);
    } else {
      setShowBanner(false);
    }
  }, [activeOrderAfterLogin, dispatch]);
  return (
    <>
      {locationError && (
        <div className="text-red-500">
          {locationError}
          <button onClick={clearLocationError}>✖</button>
        </div>
      )}
      {showBanner && <ActiveOrderBanner />}
    </>
  );
};

export default ActiveDeliveryTracker;
