import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Quiz({ moduleId, userId }) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  useEffect(() => {
    const lastScore = localStorage.getItem('lastScore') || 0;
    axios.get(`http://localhost:5000/api/quizzes/${moduleId}?lastScore=${lastScore}`)
      .then(res => setQuestions(res.data));
  }, [moduleId]);

  const handleChange = (qId, value) => {
    setAnswers({ ...answers, [qId]: value });
  };

  const handleSubmit = async () => {
    let correct = 0;
    questions.forEach(q => { if (answers[q.id] === q.answer) correct++; });
    const percentage = (correct / questions.length) * 100;
    setScore(percentage);
    localStorage.setItem('lastScore', percentage);

    await axios.post('http://localhost:5000/api/quizzes/submit', {
      userId, moduleId, score: percentage
    });
    alert('Quiz submitted! Score: ' + percentage);
  };

  return (
    <div>
      <h1>Quiz</h1>
      {questions.map(q => (
        <div key={q.id}>
          <p>{q.question}</p>
          {q.options.map((opt, i) => (
            <label key={i}>
              <input type="radio" name={q.id} value={opt} onChange={e => handleChange(q.id, e.target.value)} />
              {opt}
            </label>
          ))}
        </div>
      ))}
      <button onClick={handleSubmit}>Submit</button>
      {score && <p>Your score: {score}%</p>}
    </div>
  );
}
