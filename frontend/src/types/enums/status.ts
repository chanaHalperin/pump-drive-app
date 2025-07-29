export const STATUS_MAP = {
    open: "open",
    archive: "archive",
    today: "today",
    tomorrow: "tomorrow",
} as const;

export type StatusType = keyof typeof STATUS_MAP;
export type StatusValue = (typeof STATUS_MAP)[StatusType];
