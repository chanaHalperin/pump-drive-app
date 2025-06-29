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
const API_URL = `${import.meta.env.VITE_API_URL}/ArchiveTransports`;

const ArchiveTransport: React.FC = () => {
  const token = "";
  const [posts, setPosts] = useState<TransportType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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


  return (
    <div>
      <h2>Transports Manager</h2>
      {error && <div style={{ color: "red" }}>{error}</div>}
      {loading && <div>Loading...</div>}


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

export default ArchiveTransport;