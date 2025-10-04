import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav>
      <Link to="/">Dashboard</Link> | 
      <Link to="/courses">Courses</Link> | 
      <Link to="/groups">Study Groups</Link> | 
      <button onClick={handleLogout}>Logout</button>
    </nav>
  );
}
