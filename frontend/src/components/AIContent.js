import React, { useState } from "react";
import API from "../api/api";

const AIContent = () => {
  const [topic, setTopic] = useState("");
  const [content, setContent] = useState("");

  const generateContent = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await API.post("/ai/generate", { topic }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setContent(res.data.content);
    } catch (err) {
      console.error(err);
      alert("Failed to generate content");
    }
  };

  return (
    <div>
      <h2>AI Learning Content</h2>
      <input type="text" placeholder="Enter topic" value={topic} onChange={e => setTopic(e.target.value)} />
      <button onClick={generateContent}>Generate</button>
      <div>
        <h3>Generated Content:</h3>
        <p>{content}</p>
      </div>
    </div>
  );
};

export default AIContent;
