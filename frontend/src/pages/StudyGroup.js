import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

export default function StudyGroup() {
  const { groupId } = useParams();
  const userId = 1; // replace with auth
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const fetchMessages = async () => {
    const res = await axios.get('http://localhost:5000/api/groups', { headers: { Authorization: localStorage.getItem('token') } });
    setMessages(res.data);
  };

  const sendMessage = async () => {
    await axios.post(`http://localhost:5000/api/groups/${groupId}/message`, { userId, content: input }, { headers: { Authorization: localStorage.getItem('token') } });
    setInput('');
    fetchMessages();
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  return (
    <div>
      <h1>Study Group</h1>
      {messages.map(msg => <p key={msg.id}><b>{msg.UserId}:</b> {msg.content}</p>)}
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}
