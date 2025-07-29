import React, { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import type { Pump, Transport } from "../../types/interfaces/transport";
import Loading from "../Loading";
import UpdateTransport from "./UpdateTransport";

const UpdateTransportPage: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [transport, setTransport] = useState<Transport | null>(null);
    const [pumps, setPumps] = useState<Pump[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadData() {
            try {
                const [transportRes, pumpsRes] = await Promise.all([
                    fetch(
                        `${import.meta.env.VITE_API_URL}/transportsList/${id}`,
                    ),
                    fetch(`${import.meta.env.VITE_API_URL}/pumps`),
                ]);

                if (!transportRes.ok || !pumpsRes.ok)
                    throw new Error("Failed to load data");

                const transportData = await transportRes.json();
                const pumpsData = await pumpsRes.json();

                setTransport(transportData);
                setPumps(pumpsData);
            } catch (e: unknown) {
                if (e instanceof Error) {
                    setError(e.message);
                } else {
                    setError("Unknown error");
                }
            } finally {
                setLoading(false);
            }
        }

        loadData();
    }, [id]);

    const handleSave = async (updatedTransport: Transport): Promise<void> => {
        try {
            const res = await fetch(
                `${import.meta.env.VITE_API_URL}/transportsList/${id}`,
                {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(updatedTransport),
                },
            );

            if (!res.ok) throw new Error("Failed to save");

            navigate("/transport");
        } catch (e) {
            console.error("Save error:", e);
        }
    };

    if (loading) return <Loading />;
    if (error)
        return <div className="text-red-500 text-center p-4">{error}</div>;
    if (!transport) return null;

    return (
        <UpdateTransport
            transport={transport}
            pumps={pumps}
            onSave={handleSave}
        />
    );
};

export default UpdateTransportPage;
