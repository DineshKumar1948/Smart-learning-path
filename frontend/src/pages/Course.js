import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    axios.get('http://localhost:5000/api/courses', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setCourses(res.data));
  }, [token]);

  return (
    <div>
      <h1>Courses</h1>
      {courses.map(course => (
        <div key={course.id}>
          <h2>{course.title}</h2>
          <p>{course.description}</p>
          {course.Modules.map(m => (
            <Link key={m.id} to={`/quiz/${m.id}`}>
              <p>Module: {m.title}</p>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
