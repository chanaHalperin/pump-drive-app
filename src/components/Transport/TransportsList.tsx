import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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

const TransportList: React.FC = () => {
  const token = "";
  const [posts, setPosts] = useState<TransportType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newPost, setNewPost] = useState<Omit<TransportType, "id">>({
    status: "",
    driverId: 0,
    origin: "",
    destination: "",
    date: "",
    cargo: "",
    documents: [],
    MapTracking: [],
  });

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch transports");
      const data = await res.json();
      setPosts(data);
    } catch (err: unknown) {
      if (err instanceof Error)
        setError(err.message);
      else
        setError("error while fetch transports");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [token]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newPost),
      });
      if (!res.ok) throw new Error("Failed to create transport");
      setNewPost({
        status: "",
        driverId: 0,
        origin: "",
        destination: "",
        date: "",
        cargo: "",
        documents: [],
        MapTracking: [],
      });
      fetchPosts();
    } catch (err: unknown) {
      if (err instanceof Error)
        setError(err.message);
      else
        setError("error while trying creating new object");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div>
      <h2>Transports Manager</h2>
      {error && <div style={{ color: "red" }}>{error}</div>}
      {loading && <div>Loading...</div>}

      <form onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Status"
          value={newPost.status}
          onChange={e => setNewPost({ ...newPost, status: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Driver ID"
          value={newPost.driverId}
          onChange={e => setNewPost({ ...newPost, driverId: Number(e.target.value) })}
          required
        />
        <input
          type="text"
          placeholder="Origin"
          value={newPost.origin}
          onChange={e => setNewPost({ ...newPost, origin: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Destination"
          value={newPost.destination}
          onChange={e => setNewPost({ ...newPost, destination: e.target.value })}
          required
        />
        <input
          type="date"
          placeholder="Date"
          value={newPost.date}
          onChange={e => setNewPost({ ...newPost, date: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Cargo"
          value={newPost.cargo}
          onChange={e => setNewPost({ ...newPost, cargo: e.target.value })}
          required
        />
        <button type="submit">Add Transport</button>
      </form>

      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <b>ID:</b> {post.id} | <b>Date:</b> {post.date}
            <Link to={`/transport/${post.id}`}>Open</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TransportList;