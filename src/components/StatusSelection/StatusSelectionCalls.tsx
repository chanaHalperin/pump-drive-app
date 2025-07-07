import { useState } from 'react';
import StatusSelection from './StatusSelection';

export default function NavigationTester() {
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const handlePopupClose = () => {
        setIsPopupOpen(false);
    };

    return (
        <div style={{ padding: '2rem' }}>
            <button onClick={() => setIsPopupOpen(true)}>open status-selection popUp</button>
            {isPopupOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white rounded-lg p-4">
                        <StatusSelection onClose={handlePopupClose} />
                    </div>
                </div>
            )}
        </div>
    );
}
