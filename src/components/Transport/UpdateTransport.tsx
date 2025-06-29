import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type TransportType = {
  id: number;
  status: string;
  driverId: number;
  origin: string;
  destination: string;
  date: string;
  cargo: string;
  documents: number[];
  MapTracking: { lat: number; lng: number; timestamp: string }[];
};
const API_URL = `${import.meta.env.VITE_API_URL}/TransportsList`;

const UpdateTransport: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const token = "";
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editPost, setEditPost] = useState<TransportType | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      setError(null);
      try {
        console.log(id)
        const res = await fetch(`${API_URL}/${Number(id)}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Failed to fetch transport");
        const data = await res.json();
        setEditPost(data);
      } catch (err: unknown) {
        if (err instanceof Error)
          setError(err.message);
        else
          setError("error while fetch transport");
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id, token]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editPost) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/${editPost.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(editPost),
      });
      if (!res.ok) throw new Error("Failed to update transport");
    } catch (err: unknown) {
      if (err instanceof Error)
        setError(err.message);
      else
        setError("error while update transport");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Edit Transport</h2>
      {error && <div style={{ color: "red" }}>{error}</div>}
      {loading && <div>Loading...</div>}

      {editPost && (
        <form onSubmit={handleUpdate}>
          <input type="text" value={editPost.status} onChange={e => setEditPost({ ...editPost, status: e.target.value })} required />
          <input type="number" value={editPost.driverId} onChange={e => setEditPost({ ...editPost, driverId: Number(e.target.value) })} required />
          <input type="text" value={editPost.origin} onChange={e => setEditPost({ ...editPost, origin: e.target.value })} required />
          <input type="text" value={editPost.destination} onChange={e => setEditPost({ ...editPost, destination: e.target.value })} required />
          <input type="date" value={editPost.date} onChange={e => setEditPost({ ...editPost, date: e.target.value })} required />
          <input type="text" value={editPost.cargo} onChange={e => setEditPost({ ...editPost, cargo: e.target.value })} required />
          <button type="submit">Update</button>
          <button type="button" onClick={() => fetchPost()}>Cancel</button>
        </form>
      )}
    </div>
  );
};

export default UpdateTransport;