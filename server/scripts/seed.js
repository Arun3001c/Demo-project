/*
One-time seed script to populate Projects and Clients collections.
Run from the `server` folder:

  node scripts/seed.js

It reads MONGODB_URI from environment (or uses local default).
*/

const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '..', '.env') });

const Project = require('../models/Project');
const Client = require('../models/Client');

const MONGO = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/the_honest_company';

const sampleProjects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured online shopping platform with payment integration and inventory management.',
    category: 'Web Development',
    link: 'https://example.com/ecommerce',
  },
  {
    title: 'Healthcare Dashboard',
    description: 'Comprehensive analytics dashboard for patient management and reporting.',
    category: 'Dashboard',
    link: 'https://example.com/healthcare',
  },
];

const sampleClients = [
  {
    name: 'Sarah Johnson',
    company: 'TechStart Inc.',
    testimonial: "Working with LeadGen Pro was an incredible experience. They transformed our digital presence and helped us reach new customers.",
    rating: 5,
  },
  {
    name: 'Michael Chen',
    company: 'GrowthHub',
    testimonial: 'The team delivered beyond our expectations. Our conversion rates increased after implementing their solutions.',
    rating: 5,
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('Connected to', MONGO);

    const projectCount = await Project.countDocuments();
    const clientCount = await Client.countDocuments();

    if (projectCount === 0) {
      await Project.insertMany(sampleProjects);
      console.log('Seeded Projects:', sampleProjects.length);
    } else {
      console.log('Projects collection is not empty — skipping project seeding.');
    }

    if (clientCount === 0) {
      await Client.insertMany(sampleClients);
      console.log('Seeded Clients:', sampleClients.length);
    } else {
      console.log('Clients collection is not empty — skipping client seeding.');
    }

    await mongoose.disconnect();
    console.log('Done.');
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();