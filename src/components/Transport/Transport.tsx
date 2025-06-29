import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

type TransportType = {
  id: number;
  status: string;
  driverId: number;
  origin: string;
  destination: string;
  date: string;
  cargo: string;
  documents: number[];
  mapTracking: { lat: number; lng: number; timestamp: string }[];
};
const API_URL = `${import.meta.env.VITE_API_URL}/transportsList`;

const Transport: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const token = "";
  const [post, setPost] = useState<TransportType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPost = async () => {
    setLoading(true);
    setError(null);
    console.log(id)
    try {
      const res = await fetch(`${API_URL}/${Number(id)}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch transports");
      const data = await res.json();
      setPost(data);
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
    fetchPost();
  }, [id, token]);


  const handleDelete = async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to delete transport");
      fetchPost();
    } catch (err: unknown) {
      if (err instanceof Error)
        setError(err.message);
      else
        setError("error while delete transport");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>My Transport</h2>
      {error && <div style={{ color: "red" }}>{error}</div>}
      {loading && <div>Loading...</div>}

      {post && <div>
        <b>ID: </b> {post.id} <br></br>
        <b>Status: </b> {post.status} <br></br>
        <b>Driver: </b> {post.driverId} <br></br>
        <b>From: </b> {post.origin} <br></br>
        <b>To: </b> {post.destination} <br></br>
        <b>Date: </b> {post.date} <br></br>
        <b>Cargo: </b> {post.cargo} <br></br>
        {post.status !== "finished" && <Link to={`/update-transport/${Number(id)}`}>Edit</Link>}
        <button onClick={() => handleDelete(post.id)}>Delete</button>
      </div>}
    </div>
  );
};

export default Transport;