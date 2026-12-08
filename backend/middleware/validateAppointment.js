const mongoose = require('mongoose');

const ALLOWED_SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
];

const ALLOWED_VISIT_TYPES = ['in-person', 'video'];

function validateAppointment(req, res, next) {
  const { doctorId, date, timeSlot, visitType } = req.body;

  if (!doctorId || !mongoose.isValidObjectId(doctorId)) {
    return res.status(400).json({ success: false, message: 'Invalid or missing doctorId.' });
  }

  if (!date) {
    return res.status(400).json({ success: false, message: 'Date is required.' });
  }

  const parsedDate = new Date(date);
  if (isNaN(parsedDate.getTime())) {
    return res.status(400).json({ success: false, message: 'Invalid date format.' });
  }

  // Normalize both to UTC midnight so today is allowed
  const bookingDay = new Date(Date.UTC(parsedDate.getUTCFullYear(), parsedDate.getUTCMonth(), parsedDate.getUTCDate()));
  const now = new Date();
  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));

  if (bookingDay < today) {
    return res.status(400).json({ success: false, message: 'Appointment date cannot be in the past.' });
  }

  if (!timeSlot || !ALLOWED_SLOTS.includes(timeSlot)) {
    return res.status(400).json({ success: false, message: 'Invalid or missing timeSlot.' });
  }

  if (visitType !== undefined && !ALLOWED_VISIT_TYPES.includes(visitType)) {
    return res.status(400).json({ success: false, message: 'Invalid visitType. Must be in-person or video.' });
  }

  next();
}

module.exports = validateAppointment;
