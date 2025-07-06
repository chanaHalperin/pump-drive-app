import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import type { RootState } from "../redux/store/srore";
import { updateTransport } from "../redux/slices/TransportList";

interface StatusSelectionProps {
    onClose: () => void;
}

const StatusSelection: React.FC<StatusSelectionProps> = ({ onClose }) => {
    const dispatch = useDispatch();
    const userId = useSelector((state: RootState) => state.user.user?.id);
    const transportId = useSelector((state: RootState) => state.user.user?.transportId);
    const STATUSES = useSelector((state: RootState) => state.status.statuses);
    const transports = useSelector((state: RootState) => state.transports.transportList);

    const [currentStatus, setCurrentStatus] = useState<number | null>(null);
    const [selectedStatus, setSelectedStatus] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [conflictId, setConflictId] = useState<string | null>(null);

    console.log(transportId + "transportId")
    useEffect(() => {
        if (!transportId || !transports.length) return;
        const transport = transports.find(t => t.id === transportId);
        if (transport) {
            setCurrentStatus(transport.status);
            console.log("after update currentStatus")
            setSelectedStatus(transport.status);
        } else {
            setError("Transport not found.");
        }
    }, [transportId, transports]);

    const getConflictTransportId = (status: number): string | null => {
        if (status >= 2 && status <= 5) {
            const conflict = transports.find(
                (t) => t.driverId === userId && t.status >= 2 && t.status <= 5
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
        if (status !== currentStatus + 1) {
            setError("You cannot jump to more than one status step.");
            return;
        }

        const conflict = getConflictTransportId(status);
        if (conflict) {
            setError(`Another order is already in "${STATUSES.find(s => s.code === status)?.label}" status.`);
            setConflictId(conflict);
            return;
        }

        setSelectedStatus(status); // ✅ valid status ready for update
    };

    const handleUpdate = async () => {
        if (selectedStatus === null || transportId === undefined) return;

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

            // ✅ Find the transport locally
            const updated = transports.find(t => t.id === transportId);
            if (!updated) throw new Error("Local transport not found");

            // ✅ Update its status
            const updatedTransport = {
                ...updated,
                status: selectedStatus,
                id: String(updated.id),
                driverId: updated.driverId ? String(updated.driverId) : ""
            };

            // ✅ Dispatch the full object
            dispatch(updateTransport(updatedTransport));

            onClose();
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Unknown error");
        }
    };

    console.log(transports)
    console.log(currentStatus)

    if (!transports.length) return <div className="p-4">Loading transports...</div>;
    if (currentStatus === null) return <div className="p-4">Loading...</div>;

    return (
        <div className="p-4">
            <h3 className="text-lg font-bold mb-4">Select Status</h3>

            {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded">
                    {error}
                    {conflictId && (
                        <Link to={`/transport/${conflictId}`} className="text-blue-600 underline ml-2">
                            Go to order →
                        </Link>
                    )}
                </div>
            )}

            <ul className="space-y-2">
                {STATUSES.map((status) => {
                    const isCurrent = status.code === currentStatus;
                    const isNext = status.code === currentStatus + 1;
                    const isPast = status.code < currentStatus;
                    const isFuture = status.code > currentStatus + 1;

                    let classes = "px-4 py-2 rounded-lg border transition-all font-semibold";

                    if (isCurrent) {
                        classes += " bg-green-700 text-white border-green-700";
                    } else if (isNext) {
                        classes += " bg-green-200 hover:bg-green-300 cursor-pointer border-green-300";
                    } else if (isPast) {
                        classes += " bg-green-100 opacity-70 cursor-not-allowed border-green-200";
                    } else if (isFuture) {
                        classes += " bg-green-50 text-gray-500 cursor-not-allowed border-green-100";
                    }

                    return (
                        <li
                            key={status.code}
                            className={classes}
                            onClick={() => isNext && handleStatusClick(status.code)}
                        >
                            <div className="flex items-center justify-between">
                                <span>{status.label}</span>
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
