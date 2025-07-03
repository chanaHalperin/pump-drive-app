import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import type { RootState } from "../redux/store/srore";
// import type { StatusOption } from "../types/interfaces/status";

interface Transport {
    id: number;
    status: number;
}

interface StatusSelectionProps {
    onClose: () => void;
}

const StatusSelection: React.FC<StatusSelectionProps> = ({ onClose }) => {
    const { id } = useParams<{ id: string }>();
    const transportId = Number(id);

    const STATUSES = useSelector((state: RootState) => state.status.statuses);
    const transports = useSelector((state: RootState) => state.transports.transportList) as unknown as Transport[];

    const [currentStatus, setCurrentStatus] = useState<number | null>(null);
    const [selectedStatus, setSelectedStatus] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [conflictId, setConflictId] = useState<number | null>(null);

    useEffect(() => {
        if (!transportId) return;
        // אם transports עדיין לא נטען, לא לעשות כלום
        if (!transports || transports.length === 0) return;
        const transport = transports.find((t) => t.id === transportId);
        if (transport) {
            setCurrentStatus(transport.status);
            setSelectedStatus(transport.status);
        } else {
            setError("Transport not found.");
        }
    }, [transportId, transports]);

    const getConflictTransportId = (status: number): number | null => {
        if (status >= 2 && status <= 5) {
            const conflict = transports.find(
                (t) => t.status === status && t.id !== transportId
            );
            return conflict ? conflict.id : null;
        }
        return null;
    };

    const handleStatusClick = (status: number) => {
        setError(null);
        setConflictId(null);

        if (currentStatus === null) return;

        if (status < currentStatus) {
            setError("You cannot go back to a previous status.");
            return;
        }
        const conflict = getConflictTransportId(status);
        if (conflict) {
            setError(
                `Another order is already in "${STATUSES.find(s => s.code === status)?.label}" status.`
            );
            setConflictId(conflict);
            return;
        }
        setSelectedStatus(status);
    };

    const handleUpdate = async () => {
        if (selectedStatus === null) return;
        try {
            const res = await fetch(
                `${import.meta.env.VITE_API_URL}/TransportsList/${transportId}`,
                {
                    method: "PATCH",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ status: selectedStatus }),
                }
            );
            if (!res.ok) throw new Error("Failed to update status");
            onClose();
        } catch (err: unknown) {
            if (err instanceof Error) setError(err.message);
            else setError("Unknown error");
        }
    };

    if (!transports || transports.length === 0) {
        return <div className="p-4">Loading transports...</div>;
    }
    if (currentStatus === null) {
        return <div className="p-4">Loading...</div>;
    }

    return (
        <div className="p-4">
            <h3 className="text-lg font-bold mb-4">Select Status</h3>
            {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded">
                    {error}
                    {conflictId && (
                        <Link
                            to={`/transport/${conflictId}`}
                            className="text-blue-600 underline ml-2"
                        >
                            Go to order →
                        </Link>
                    )}
                </div>
            )}
            <ul className="space-y-2">
                {STATUSES.map((status) => {
                    const isPast = status.code < currentStatus;
                    const isCurrent = status.code === currentStatus;
                    const isBlocked = !!getConflictTransportId(status.code);
                    const isSelected = selectedStatus === status.code && !isCurrent;

                    const baseClasses = "px-4 py-2 rounded-lg cursor-pointer transition-all border";
                    const currentClasses = "bg-blue-100 font-semibold border-blue-400";
                    const pastClasses = "opacity-60 cursor-not-allowed bg-gray-100 border-gray-300";
                    const hoverableClasses = "hover:bg-blue-50 border-gray-300";
                    const selectedClasses = "ring-2 ring-blue-400";
                    const blockedClasses = "bg-yellow-100 border-yellow-300";

                    const classes = [
                        baseClasses,
                        isCurrent
                            ? currentClasses
                            : isPast
                                ? pastClasses
                                : hoverableClasses,
                        isSelected ? selectedClasses : "",
                        isBlocked ? blockedClasses : "",
                    ].join(" ");

                    return (
                        <li
                            key={status.code}
                            className={classes}
                            onClick={() => !isPast && handleStatusClick(status.code)}
                        >
                            <div className="flex items-center justify-between">
                                <span>{status.label}</span>
                                {isBlocked && (
                                    <span className="text-orange-600 text-sm italic ml-2">
                                        ⛔ Another order in this status
                                    </span>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ul>

            <div className="mt-6 flex gap-4 justify-end">
                <button
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg disabled:opacity-50"
                    onClick={handleUpdate}
                    disabled={selectedStatus === currentStatus || selectedStatus === null}
                >
                    💾 Update Status
                </button>
                <button
                    className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-6 py-2 rounded-lg"
                    onClick={onClose}
                >
                    ❌ Cancel
                </button>
            </div>
        </div>
    );
};

export default StatusSelection;