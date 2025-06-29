import React, { useEffect, useState } from "react";

type PrivacyPolicyType = {
  content: string;
};

const API_URL = `${import.meta.env.VITE_API_URL}/privacyPolicy`;

const PrivacyPolicy: React.FC = () => {
  const [post, setPost] = useState<PrivacyPolicyType>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPost = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Failed to fetch Privacy Policy");
      const data = await res.json();
      setPost(data);
    } catch (err: unknown) {
      if (err instanceof Error)
        setError(err.message);
      else
        setError("error while fetch Privacy Policy");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPost();
  }, []);

  return (
    <div>
      <h2>Privacy Policy</h2>
      {error && <div style={{ color: "red" }}>{error}</div>}
      {loading && <div>Loading...</div>}
      {post && <div>{post.content}</div>}
    </div>
  );
};

export default PrivacyPolicy;