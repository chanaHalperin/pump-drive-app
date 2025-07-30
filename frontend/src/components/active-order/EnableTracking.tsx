import useActiveDeliveryTracking from "../../hooks/useActiveDeliveryTracking";

function EnableTracking() {
    const { locationError, clearLocationError } = useActiveDeliveryTracking();
    return (
        <>
            {locationError && (
                <div>
                    {locationError}
                    <button onClick={clearLocationError}>❌</button>
                </div>
            )}
        </>
    );
}

export default EnableTracking;
