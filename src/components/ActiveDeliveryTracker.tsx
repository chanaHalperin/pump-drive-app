import useDeliveryTracking from "../hooks/useActiveDeliveryTracking";

const ActiveDeliveryTracker = () => {
  const { locationError, clearLocationError } = useDeliveryTracking();

  return locationError ? (
    <div className="text-red-500">
      {locationError}
      <button onClick={clearLocationError}>✖</button>
    </div>
  ) : null;
};

export default ActiveDeliveryTracker;
