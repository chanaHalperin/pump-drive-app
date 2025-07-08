import React, { useState } from "react";
import ExternalNavigation from "./ExternalNavigation";

interface DetailsProps {
  destinationName: string;
  destinationAddress: string;
  eta: string;
  origin: { lat: number; lng: number } | null;
  destination: { lat: number; lng: number } | null;
}

const Details = React.memo(({ destinationName, destinationAddress, eta, origin, destination }: DetailsProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-10 text-sm md:text-base">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-blue-600 text-white py-2 rounded-xl shadow-lg hover:bg-blue-700 transition"
      >
        🧭 פרטים וניווט
      </button>

      {isOpen && (
        <div className="mt-2 bg-white shadow-lg rounded-xl p-4 transition-all duration-300 ease-in-out">
          <div className="font-semibold mb-2">🧭 פרטי יעד</div>
          <div><strong>שם:</strong> {destinationName}</div>
          <div><strong>כתובת:</strong> {destinationAddress}</div>
          <div><strong>⏱ זמן הגעה משוער:</strong> {eta}</div>

          {origin && destination && (
            <div className="mt-4">
              <ExternalNavigation origin={origin} destination={destination} />
            </div>
          )}
        </div>
      )}
    </div>
  );
});

export default Details;