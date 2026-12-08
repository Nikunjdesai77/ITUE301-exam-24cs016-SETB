const STATUS_COLORS = {
  booked: '#2563eb',
  'checked-in': '#0d9488',
  'in-consultation': '#ea580c',
  completed: '#16a34a',
  cancelled: '#6b7280',
};

function formatDate(dateStr) {
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  const day = String(d.getUTCDate()).padStart(2, '0');
  const month = String(d.getUTCMonth() + 1).padStart(2, '0');
  const year = d.getUTCFullYear();
  return `${day}/${month}/${year}`;
}

export default function AppointmentCard({
  appointmentNo,
  doctorName,
  date,
  timeSlot,
  visitType,
  status,
  fee,
  onCancel,
}) {
  const badgeColor = STATUS_COLORS[status] || '#6b7280';

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <strong>#{appointmentNo}</strong>
        <div>
          {visitType === 'video' && <span style={styles.videoTag}>VIDEO</span>}
          <span style={{ ...styles.pill, backgroundColor: badgeColor }}>{status}</span>
        </div>
      </div>

      <p style={styles.row}><b>Doctor:</b> {doctorName}</p>
      <p style={styles.row}><b>Date:</b> {formatDate(date)}</p>
      <p style={styles.row}><b>Time Slot:</b> {timeSlot}</p>
      <p style={styles.row}><b>Visit Type:</b> {visitType}</p>
      <p style={styles.row}><b>Fee:</b> ₹{fee}</p>

      {status === 'booked' && (
        <button onClick={() => onCancel(appointmentNo)} style={styles.cancelBtn}>
          Cancel
        </button>
      )}
    </div>
  );
}

const styles = {
  card: {
    border: '1px solid #ccc',
    borderRadius: '6px',
    padding: '14px',
    marginBottom: '12px',
    backgroundColor: '#fff',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  },
  pill: {
    color: '#fff',
    padding: '3px 10px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: 'bold',
    textTransform: 'capitalize',
  },
  videoTag: {
    backgroundColor: '#7c3aed',
    color: '#fff',
    padding: '3px 8px',
    borderRadius: '4px',
    fontSize: '11px',
    fontWeight: 'bold',
    marginRight: '8px',
  },
  row: { margin: '4px 0', fontSize: '14px' },
  cancelBtn: {
    marginTop: '8px',
    padding: '6px 12px',
    backgroundColor: '#dc2626',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};
