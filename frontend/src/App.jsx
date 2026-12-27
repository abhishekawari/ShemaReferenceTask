import { useState, useEffect } from "react";
import "./App.css";

const API = "https://shemareferencetask.onrender.com";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [users, setUsers] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [userId, setUserId] = useState("");
  const [posts, setPosts] = useState([]);
  const [message, setMessage] = useState("");

  const fetchData = async () => {
    try {
      const userResponse = await fetch(`${API}/users`);
      const postResponse = await fetch(`${API}/posts`);

      const userData = await userResponse.json();
      const postData = await postResponse.json();

      if (userResponse.ok) setUsers(userData);
      if (postResponse.ok) setPosts(postData);
    } catch (error) {
      setMessage("Unable to connect to backend.");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addUser = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email })
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setMessage("User created successfully!");
      setName("");
      setEmail("");
      fetchData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const addPost = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API}/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content, userId })
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setMessage("Post created successfully!");
      setTitle("");
      setContent("");
      setUserId("");
      fetchData();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>Schema Reference App</h1>
        <p>React + Express + MongoDB</p>
      </header>

      {message && <p className="message">{message}</p>}

      <div className="forms">
        <section className="card">
          <h2>Register User</h2>
          <form onSubmit={addUser}>
            <input
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Add User</button>
          </form>
        </section>

        <section className="card">
          <h2>Create Post</h2>
          <form onSubmit={addPost}>
            <input
              placeholder="Post Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <textarea
              placeholder="Post Content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
            <select
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              required
            >
              <option value="">Select User</option>
              {users.map((user) => (
                <option key={user._id} value={user._id}>
                  {user.name}
                </option>
              ))}
            </select>
            <button type="submit">Add Post</button>
          </form>
        </section>
      </div>

      <section className="card posts">
        <h2>All Posts</h2>
        <button onClick={fetchData}>Refresh Posts</button>

        {posts.map((post) => (
          <div className="post" key={post._id}>
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <small>
              Posted by: {post.user?.name || "Unknown"} (
              {post.user?.email || "No email"})
            </small>
          </div>
        ))}
      </section>
    </div>
  );
}

export default App;