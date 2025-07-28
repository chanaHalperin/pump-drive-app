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
                    <div className="bg-white rounded-xl p-6 shadow-lg animate-popup-fade-in w-full max-w-md">
                        <StatusSelection onClose={handlePopupClose} />
                    </div>
                </div>
            )}


        </div>
    );
}