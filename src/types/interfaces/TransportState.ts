export type DateRange = {
    start: Date | null;
    end: Date | null;
  };
  
export interface TransportState {
    selectedDates: DateRange | null;
  }
  
  