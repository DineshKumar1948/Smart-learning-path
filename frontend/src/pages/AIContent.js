import { useState } from 'react';
import axios from 'axios';

export default function AIContent() {
  const [topic, setTopic] = useState('');
  const [content, setContent] = useState('');

  const generate = async () => {
    const res = await axios.post('http://localhost:5000/api/ai/generate', { topic });
    setContent(res.data.content);
  };

  return (
    <div>
      <input placeholder="Enter topic" value={topic} onChange={e => setTopic(e.target.value)} />
      <button onClick={generate}>Generate Content</button>
      <div>{content}</div>
    </div>
  );
}
