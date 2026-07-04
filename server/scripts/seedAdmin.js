/**
 * Seed script to create default admin user.
 * Run: node scripts/seedAdmin.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

const seedAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    const exists = await User.findOne({ email: 'admin@librasmart.com' });
    if (exists) {
      console.log('Admin user already exists');
      process.exit(0);
    }

    await User.create({
      name: 'Library Admin',
      email: 'admin@librasmart.com',
      password: 'admin123',
      role: 'admin',
      department: 'Library'
    });

    console.log('Admin user created successfully');
    console.log('Email: admin@librasmart.com');
    console.log('Password: admin123');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
};

seedAdmin();
