interface Delivery {
    id: string,
    driverId: string,
    status: number,
    origin: string,
    destination: string,
    date: string,
    cargo: string,
    documents: string[],
    mapTracking: { lat: number, lng: number, timestamp: string }[]
}
interface DeliveryCardProps {
    delivery: Delivery;
}

const DeliveryCard: React.FC<DeliveryCardProps> = ({ delivery }) => {
    return (
        <div>
            <h3>Delivery ID: {delivery.id}</h3>
            <p>Date: {delivery.date}</p>
            <p>Status: {delivery.status}</p>
        </div>
    );
};

export default DeliveryCard;
