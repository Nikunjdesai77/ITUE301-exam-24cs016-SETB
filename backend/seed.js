require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Doctor = require('./models/Doctor');
const User = require('./models/User');

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB for seeding...');

  await Doctor.deleteMany({});
  const doctors = await Doctor.insertMany([
    {
      name: 'Dr. Aarav Mehta',
      specialization: 'Cardiology',
      consultationFee: 500,
      isAvailable: true,
    },
    {
      name: 'Dr. Priya Sharma',
      specialization: 'Dermatology',
      consultationFee: 400,
      isAvailable: true,
    },
    {
      name: 'Dr. Rohan Patel',
      specialization: 'Orthopedics',
      consultationFee: 600,
      isAvailable: false,
    },
  ]);
  console.log(`Seeded ${doctors.length} doctors.`);

  const hashedPassword = await bcrypt.hash('123456', 10);

  await User.findOneAndUpdate(
    { email: 'doctor@medislot.com' },
    {
      name: 'Dr. Aarav Mehta',
      email: 'doctor@medislot.com',
      password: hashedPassword,
      phone: '9876543210',
      role: 'doctor',
    },
    { upsert: true, new: true }
  );

  await User.findOneAndUpdate(
    { email: 'patient@medislot.com' },
    {
      name: 'Nikunj Desai',
      email: 'patient@medislot.com',
      password: hashedPassword,
      phone: '9123456789',
      role: 'patient',
    },
    { upsert: true, new: true }
  );

  console.log('Seeded doctor@medislot.com and patient@medislot.com (password: 123456)');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
