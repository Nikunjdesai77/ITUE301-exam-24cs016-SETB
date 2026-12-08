import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function DoctorPanel() {
  const { role } = useAuth();

  if (role !== 'doctor') {
    return <Navigate to="/my-appointments" replace />;
  }

  return (
    <div style={{ maxWidth: '650px', margin: '0 auto', padding: '16px' }}>
      <h2>Doctor Panel</h2>
      <p>
        Manage patient visit status updates here (booked → checked-in →
        in-consultation → completed).
      </p>
    </div>
  );
}
