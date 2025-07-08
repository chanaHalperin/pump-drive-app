import { useState } from "react";

interface ExternalNavigationProps {
  origin: { lat: number; lng: number };
  destination: { lat: number; lng: number };
}

const ExternalNavigation = ({ origin, destination }: ExternalNavigationProps) => {
  const [provider, setProvider] = useState<'google' | 'waze'>('google');

  const openInNavigation = () => {
    const url =
      provider === 'google'
        ? `https://www.google.com/maps/dir/?api=1&origin=${origin.lat},${origin.lng}&destination=${destination.lat},${destination.lng}&travelmode=driving`
        : `https://waze.com/ul?ll=${destination.lat},${destination.lng}&navigate=yes`;

    window.open(url, '_blank');
  };

  return (
    <div className="w-full text-sm mt-4 flex flex-col items-start gap-2">
      {/* {provider === 'waze' && (
        <span className="text-xs text-gray-500">
          ⚠️ Waze תמיד יתחיל מהמיקום הנוכחי בלבד.
        </span>
      )} */}

      <div className="w-full flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-1 cursor-pointer">
            <input
              type="radio"
              value="google"
              checked={provider === 'google'}
              onChange={() => setProvider('google')}
            />
            Google
          </label>
          <label className="flex items-center gap-1 cursor-pointer">
            <input
              type="radio"
              value="waze"
              checked={provider === 'waze'}
              onChange={() => setProvider('waze')}
            />
            Waze
          </label>
        </div>

        <button onClick={openInNavigation} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          🚗 פתח ניווט
        </button>
      </div>
    </div>
  );
};

export default ExternalNavigation;