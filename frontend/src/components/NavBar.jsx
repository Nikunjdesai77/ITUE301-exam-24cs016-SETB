import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function NavBar() {
  const { token, user, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>MediSlot</div>
      <div style={styles.links}>
        {!token && <Link to="/" style={styles.link}>Login</Link>}
        {token && <Link to="/book" style={styles.link}>Book Appointment</Link>}
        {token && <Link to="/my-appointments" style={styles.link}>My Appointments</Link>}
        {token && role === 'doctor' && (
          <Link to="/doctor" style={styles.link}>Doctor Panel</Link>
        )}
        {token && (
          <>
            <span style={styles.user}>({user?.name})</span>
            <button onClick={handleLogout} style={styles.btn}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 20px',
    backgroundColor: '#1c3d5e',
    color: '#fff',
    marginBottom: '20px',
  },
  brand: { fontWeight: 'bold', fontSize: '18px' },
  links: { display: 'flex', gap: '15px', alignItems: 'center' },
  link: { color: '#fff', textDecoration: 'none' },
  user: { fontSize: '14px', opacity: 0.9 },
  btn: {
    padding: '5px 10px',
    cursor: 'pointer',
    background: '#fff',
    color: '#1c3d5e',
    border: 'none',
    borderRadius: '4px',
  },
};
