const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5002;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Admin-only (demo security)
const ADMIN_SECRET = process.env.ADMIN_SECRET || 'bracu_admin_123';
function requireAdmin(req, res, next) {
  const secret = req.headers['x-admin-secret'];
  if (secret !== ADMIN_SECRET) return res.status(403).json({ error: 'Admin only' });
  next();
}

// MongoDB connect
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

/* ------------------- Schemas ------------------- */

// Alumni (NEW)
const Alumni = mongoose.model(
  'Alumni',
  new mongoose.Schema({
    name: { type: String, required: true },
    department: String,
    batch: String,
    position: String,
    email: String,
    phone: String,
    linkedin: String,
    createdAt: { type: Date, default: Date.now },
  })
);

// Lost & Found
const LostFoundItem = mongoose.model(
  'LostFoundItem',
  new mongoose.Schema({
    type: { type: String, enum: ['lost', 'found'], required: true },
    title: { type: String, required: true },
    description: String,
    location: String,
    date: { type: String, required: true },
    contact: { type: String, required: true },
    postedBy: String,
    createdAt: { type: Date, default: Date.now },
  })
);

// Ride Share
const Ride = mongoose.model(
  'Ride',
  new mongoose.Schema({
    from: { type: String, required: true },
    to: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    seats: { type: Number, required: true },
    contact: { type: String, required: true },
    notes: String,
    postedBy: String,
    createdAt: { type: Date, default: Date.now },
  })
);

// Lab Market
const LabItem = mongoose.model(
  'LabItem',
  new mongoose.Schema({
    title: { type: String, required: true },
    courseCode: String,
    category: String,
    price: Number,
    condition: String,
    contact: { type: String, required: true },
    description: String,
    postedBy: String,
    createdAt: { type: Date, default: Date.now },
  })
);

// Blood Bank
const BloodDonor = mongoose.model(
  'BloodDonor',
  new mongoose.Schema({
    name: { type: String, required: true },
    bloodGroup: { type: String, required: true },
    phone: { type: String, required: true },
    location: String,
    lastDonated: String,
    notes: String,
    postedBy: String,
    createdAt: { type: Date, default: Date.now },
  })
);

// Job Board
const Job = mongoose.model(
  'Job',
  new mongoose.Schema({
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: String,
    type: String,
    link: String,
    contact: String,
    description: String,
    postedBy: String,
    createdAt: { type: Date, default: Date.now },
  })
);

/* ------------------- Basic routes ------------------- */

app.get('/', (req, res) => res.send('BRACU Student Assistant API (port 5002)'));
app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'Health route on port 5002' }));

/* ------------------- Alumni API (NEW) ------------------- */

// Anyone can view alumni
app.get('/api/alumni', async (req, res) => {
  try {
    const items = await Alumni.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    console.error('alumni GET error:', err);
    res.status(500).json({ error: 'Failed to fetch alumni' });
  }
});

// Admin can add alumni
app.post('/api/alumni', requireAdmin, async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'Name is required' });

    const saved = await new Alumni(req.body).save();
    res.status(201).json(saved);
  } catch (err) {
    console.error('alumni POST error:', err);
    res.status(500).json({ error: 'Failed to create alumni' });
  }
});

// Admin can delete alumni
app.delete('/api/alumni/:id', requireAdmin, async (req, res) => {
  try {
    await Alumni.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error('alumni DELETE error:', err);
    res.status(500).json({ error: 'Failed to delete alumni' });
  }
});

/* ------------------- Lost & Found ------------------- */

app.get('/api/lost-found', async (req, res) => {
  const items = await LostFoundItem.find().sort({ createdAt: -1 });
  res.json(items);
});

app.post('/api/lost-found', async (req, res) => {
  const { type, title, date, contact } = req.body;
  if (!type || !title || !date || !contact) return res.status(400).json({ error: 'Missing required fields' });
  const saved = await new LostFoundItem(req.body).save();
  res.status(201).json(saved);
});

app.delete('/api/lost-found/:id', requireAdmin, async (req, res) => {
  await LostFoundItem.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

/* ------------------- Ride Share ------------------- */

app.get('/api/rides', async (req, res) => {
  const rides = await Ride.find().sort({ createdAt: -1 });
  res.json(rides);
});

app.post('/api/rides', async (req, res) => {
  const { from, to, date, time, seats, contact } = req.body;
  if (!from || !to || !date || !time || !seats || !contact) return res.status(400).json({ error: 'Missing required fields' });

  const seatsNum = parseInt(seats, 10);
  if (Number.isNaN(seatsNum) || seatsNum <= 0) return res.status(400).json({ error: 'Seats must be a positive number' });

  const saved = await new Ride({ ...req.body, seats: seatsNum }).save();
  res.status(201).json(saved);
});

app.delete('/api/rides/:id', requireAdmin, async (req, res) => {
  await Ride.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

/* ------------------- Lab Market ------------------- */

app.get('/api/lab-items', async (req, res) => {
  const items = await LabItem.find().sort({ createdAt: -1 });
  res.json(items);
});

app.post('/api/lab-items', async (req, res) => {
  const { title, contact } = req.body;
  if (!title || !contact) return res.status(400).json({ error: 'Title and contact are required' });

  const priceNum = req.body.price ? parseFloat(req.body.price) : undefined;
  if (req.body.price && Number.isNaN(priceNum)) return res.status(400).json({ error: 'Price must be a number' });

  const saved = await new LabItem({ ...req.body, price: priceNum }).save();
  res.status(201).json(saved);
});

app.delete('/api/lab-items/:id', requireAdmin, async (req, res) => {
  await LabItem.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

/* ------------------- Blood Bank ------------------- */

app.get('/api/blood-donors', async (req, res) => {
  const donors = await BloodDonor.find().sort({ createdAt: -1 });
  res.json(donors);
});

app.post('/api/blood-donors', async (req, res) => {
  const { name, bloodGroup, phone } = req.body;
  if (!name || !bloodGroup || !phone) return res.status(400).json({ error: 'Name, blood group and phone are required' });

  const saved = await new BloodDonor(req.body).save();
  res.status(201).json(saved);
});

app.delete('/api/blood-donors/:id', requireAdmin, async (req, res) => {
  await BloodDonor.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

/* ------------------- Jobs ------------------- */

app.get('/api/jobs', async (req, res) => {
  const jobs = await Job.find().sort({ createdAt: -1 });
  res.json(jobs);
});

app.post('/api/jobs', async (req, res) => {
  const { title, company } = req.body;
  if (!title || !company) return res.status(400).json({ error: 'Title and company are required' });

  const saved = await new Job(req.body).save();
  res.status(201).json(saved);
});

app.delete('/api/jobs/:id', requireAdmin, async (req, res) => {
  await Job.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

/* ------------------- Start ------------------- */

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));