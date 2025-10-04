import { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function Dashboard() {
  const [progress, setProgress] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get('http://localhost:5000/api/progress/1', { 
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setProgress(res.data));
  }, [token]);

  const data = progress.map(p => ({ name: p.Module.title, score: p.quiz_score }));

  return (
    <div>
      <h1>Analytics Dashboard</h1>
      <BarChart width={600} height={300} data={data}>
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <CartesianGrid stroke="#ccc" />
        <Bar dataKey="score" fill="#8884d8" />
      </BarChart>
    </div>
  );
}
