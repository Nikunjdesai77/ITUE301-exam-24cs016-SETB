import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;
const TIME_SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30'];

export default function BookAppointmentPage() {
  const { token } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('09:00');
  const [visitType, setVisitType] = useState('in-person');

  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [bookedNo, setBookedNo] = useState('');

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const res = await fetch(`${API_URL}/doctors`);
        const data = await res.json();
        if (res.ok && data.doctors) {
          setDoctors(data.doctors);
          const firstAvailable = data.doctors.find((d) => d.isAvailable);
          if (firstAvailable) setDoctorId(firstAvailable._id);
        }
      } catch (err) {
        setError('Unable to load doctors.');
      } finally {
        setLoadingDoctors(false);
      }
    }
    fetchDoctors();
  }, []);

  // Derived during render (not stored in separate state)
  const selectedDoctor = doctors.find((d) => d._id === doctorId);
  const payableFee = selectedDoctor
    ? visitType === 'video'
      ? Math.round(selectedDoctor.consultationFee * 0.8)
      : selectedDoctor.consultationFee
    : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setBookedNo('');
    setSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/appointments`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ doctorId, date, timeSlot, visitType }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message || 'Booking failed.');
        return;
      }

      setBookedNo(data.appointment.appointmentNo);
    } catch (err) {
      setError('Unable to reach the server.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Book Appointment</h2>
      {loadingDoctors && <p>Loading doctors...</p>}
      {error && <p style={styles.error}>{error}</p>}
      {bookedNo && (
        <p style={styles.success}>
          Appointment booked! Your Appointment No: <strong>{bookedNo}</strong>
        </p>
      )}

      <form onSubmit={handleSubmit} style={styles.form}>
        <label>Doctor</label>
        <select
          value={doctorId}
          onChange={(e) => setDoctorId(e.target.value)}
          required
          style={styles.input}
        >
          <option value="">-- Select Doctor --</option>
          {doctors.map((doc) => (
            <option key={doc._id} value={doc._id} disabled={!doc.isAvailable}>
              {doc.name} ({doc.specialization}) - ₹{doc.consultationFee}
              {!doc.isAvailable ? ' [Unavailable]' : ''}
            </option>
          ))}
        </select>

        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
          style={styles.input}
        />

        <label>Time Slot</label>
        <select
          value={timeSlot}
          onChange={(e) => setTimeSlot(e.target.value)}
          style={styles.input}
        >
          {TIME_SLOTS.map((slot) => (
            <option key={slot} value={slot}>{slot}</option>
          ))}
        </select>

        <label>Visit Type</label>
        <select
          value={visitType}
          onChange={(e) => setVisitType(e.target.value)}
          style={styles.input}
        >
          <option value="in-person">in-person</option>
          <option value="video">video</option>
        </select>

        <p style={styles.fee}>
          Payable fee: <strong>₹{payableFee}</strong>
        </p>

        <button type="submit" disabled={submitting} style={styles.button}>
          {submitting ? 'Booking...' : 'Confirm Booking'}
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: { maxWidth: '450px', margin: '0 auto', padding: '16px' },
  form: { display: 'flex', flexDirection: 'column', gap: '8px' },
  input: { padding: '8px', fontSize: '14px' },
  fee: { fontSize: '16px', margin: '8px 0' },
  button: {
    padding: '10px',
    backgroundColor: '#1c3d5e',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
  },
  error: { color: '#dc2626' },
  success: { color: '#16a34a', backgroundColor: '#dcfce7', padding: '10px', borderRadius: '4px' },
};
