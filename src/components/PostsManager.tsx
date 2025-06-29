import React, { useEffect, useState } from "react";
// import { useSelector } from "react-redux";

// const selectToken = (state: any) => state.auth?.token || "";

// type Post = {
//   id: number;
//   title: string;
//   content: string;
// };
type Post = {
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

const PostsManager: React.FC = () => {
//   const token = useSelector(selectToken);
  const token = "";
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [newPost, setNewPost] = useState({ title: "", content: "" });
  const [editPost, setEditPost] = useState<Post | null>(null);

  // Fetch all posts
  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch posts");
      const data = await res.json();
      setPosts(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
    // eslint-disable-next-line
  }, [token]);

  // Create post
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
      if (!res.ok) throw new Error("Failed to create post");
      setNewPost({ title: "", content: "" });
      fetchPosts();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Update post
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
      if (!res.ok) throw new Error("Failed to update post");
      setEditPost(null);
      fetchPosts();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Delete post
  const handleDelete = async (id: number) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to delete post");
      fetchPosts();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Posts Manager</h2>
      {error && <div style={{ color: "red" }}>{error}</div>}
      {loading && <div>Loading...</div>}

      {/* Create Post */}
      <form onSubmit={handleCreate}>
        <input
          type="text"
          placeholder="Title"
          value={newPost.title}
          onChange={e => setNewPost({ ...newPost, title: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Content"
          value={newPost.content}
          onChange={e => setNewPost({ ...newPost, content: e.target.value })}
          required
        />
        <button type="submit">Add Post</button>
      </form>

      {/* Edit Post */}
      {editPost && (
        <form onSubmit={handleUpdate}>
          <input
            type="text"
            value={editPost.id}
            onChange={e => setEditPost({ ...editPost, title: e.target.value })}
            required
          />
          <input
            type="text"
            value={editPost.cargo}
            onChange={e => setEditPost({ ...editPost, content: e.target.value })}
            required
          />
          <button type="submit">Update</button>
          <button type="button" onClick={() => setEditPost(null)}>
            Cancel
          </button>
        </form>
      )}

      {/* Posts List */}
      <ul>
        {posts.map(post => (
          <li key={post.id}>
            <b>{post.origin}</b>: {post.destination}{" "}
            <button onClick={() => setEditPost(post)}>Edit</button>
            <button onClick={() => handleDelete(post.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PostsManager;