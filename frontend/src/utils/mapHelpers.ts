import type { PointOnMap } from "../types/interfaces/MapTracking";

const getCoordinatesFromAddress = async (
    address: string,
): Promise<PointOnMap> => {
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`,
    );
    const data = await response.json();

    if (data.status === "OK") {
        return data.results[0].geometry.location;
    } else {
        throw new Error("cannot get coordinates from address");
    }
};

export default getCoordinatesFromAddress;
