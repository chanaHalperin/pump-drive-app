export enum PumpStatus {
    ORDER = 0,
    AWAITING_EXECUTION = 1,
    SET_OFF = 2,
    ARRIVED = 3,
    SETTLED_DOWN = 4,
    PUMPING_STARTED = 5,
    ENDING = 6
}


interface StatusColor extends Record<number, string> { }

export const PumpStatusColor: StatusColor = {
    [PumpStatus.ORDER]: '#868ea2',
    [PumpStatus.AWAITING_EXECUTION]: '#ef7954',
    [PumpStatus.SET_OFF]: 'yellow',
    [PumpStatus.ARRIVED]: 'orange',
    [PumpStatus.SETTLED_DOWN]: '#f7b661',
    [PumpStatus.PUMPING_STARTED]: '#fbc02d',
    [PumpStatus.ENDING]: 'green',
};