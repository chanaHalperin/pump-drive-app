interface Delivery {
  location?: string; 
  date: Date;
  status: string;
  color: string;
}

export interface DeliveryCardProps {
  delivery: Delivery;
}
