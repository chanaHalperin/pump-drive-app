import React from "react";

import StatusItem from "./StatusItem";

interface StatusListProps {
    statuses: { id: number }[];
    currentStatus: number;
    onStatusClick: (code: number) => void;
}

const StatusList: React.FC<StatusListProps> = ({
    statuses,
    currentStatus,
    onStatusClick,
}) => (
    <ul className="space-y-2">
        {statuses.map((status) => (
            <StatusItem
                key={status.id}
                code={status.id}
                currentStatus={currentStatus}
                onClick={() => onStatusClick(status.id)}
            />
        ))}
    </ul>
);

export default StatusList;
