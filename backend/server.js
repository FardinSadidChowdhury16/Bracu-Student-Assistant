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

// Admin-only (demo)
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

// To-Let
const ToLetPost = mongoose.model(
  'ToLetPost',
  new mongoose.Schema({
    title: { type: String, required: true },
    location: { type: String, required: true },
    rent: Number,
    availableFrom: String,
    contact: { type: String, required: true },
    description: String,
    postedBy: String,
    createdAt: { type: Date, default: Date.now },
  })
);

// Faculty Review (course-wise)
const FacultyReview = mongoose.model(
  'FacultyReview',
  new mongoose.Schema({
    courseCode: { type: String, required: true },   // e.g., CSE220
    facultyName: { type: String, required: true },  // e.g., Dr. X
    rating: { type: Number, required: true },       // 1..5
    comment: { type: String, required: true },
    postedBy: String,
    createdAt: { type: Date, default: Date.now },
  })
);

// Events (admin creates)
const Event = mongoose.model(
  'Event',
  new mongoose.Schema({
    name: { type: String, required: true },
    date: { type: String, required: true }, // YYYY-MM-DD
    time: String,
    location: String,
    description: String,
    createdAt: { type: Date, default: Date.now },
  })
);

// Thesis group finding
const ThesisPost = mongoose.model(
  'ThesisPost',
  new mongoose.Schema({
    topic: { type: String, required: true },
    requirements: { type: String, required: true },
    contact: { type: String, required: true },
    supervisor: String,
    postedBy: String,
    createdAt: { type: Date, default: Date.now },
  })
);

/* ------------------- Basic routes ------------------- */

app.get('/', (req, res) => res.send('BRACU Student Assistant API (port 5002)'));
app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'Health route on port 5002' }));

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

/* ------------------- To-Let ------------------- */

// optional search by location: /api/tolet?location=uttara
app.get('/api/tolet', async (req, res) => {
  const q = (req.query.location || '').trim().toLowerCase();
  let posts = await ToLetPost.find().sort({ createdAt: -1 });

  if (q) {
    posts = posts.filter((p) => (p.location || '').toLowerCase().includes(q));
  }

  res.json(posts);
});

app.post('/api/tolet', async (req, res) => {
  const { title, location, contact } = req.body;
  if (!title || !location || !contact) return res.status(400).json({ error: 'Title, location and contact are required' });

  const rentNum = req.body.rent ? parseFloat(req.body.rent) : undefined;
  if (req.body.rent && Number.isNaN(rentNum)) return res.status(400).json({ error: 'Rent must be a number' });

  const saved = await new ToLetPost({ ...req.body, rent: rentNum }).save();
  res.status(201).json(saved);
});

app.delete('/api/tolet/:id', requireAdmin, async (req, res) => {
  await ToLetPost.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

/* ------------------- Faculty Review ------------------- */

app.get('/api/faculty-reviews', async (req, res) => {
  // optional filter: /api/faculty-reviews?courseCode=CSE220
  const courseCode = (req.query.courseCode || '').trim().toUpperCase();

  let reviews = await FacultyReview.find().sort({ createdAt: -1 });
  if (courseCode) {
    reviews = reviews.filter((r) => (r.courseCode || '').toUpperCase() === courseCode);
  }
  res.json(reviews);
});

app.post('/api/faculty-reviews', async (req, res) => {
  const { courseCode, facultyName, rating, comment } = req.body;
  if (!courseCode || !facultyName || !rating || !comment) {
    return res.status(400).json({ error: 'courseCode, facultyName, rating, comment are required' });
  }

  const ratingNum = parseInt(rating, 10);
  if (Number.isNaN(ratingNum) || ratingNum < 1 || ratingNum > 5) {
    return res.status(400).json({ error: 'Rating must be 1 to 5' });
  }

  const saved = await new FacultyReview({ ...req.body, rating: ratingNum }).save();
  res.status(201).json(saved);
});

app.delete('/api/faculty-reviews/:id', requireAdmin, async (req, res) => {
  await FacultyReview.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

/* ------------------- Events ------------------- */

app.get('/api/events', async (req, res) => {
  const events = await Event.find().sort({ date: 1 });
  res.json(events);
});

// Admin can post events
app.post('/api/events', requireAdmin, async (req, res) => {
  const { name, date } = req.body;
  if (!name || !date) return res.status(400).json({ error: 'Event name and date are required' });

  const saved = await new Event(req.body).save();
  res.status(201).json(saved);
});

app.delete('/api/events/:id', requireAdmin, async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

/* ------------------- Thesis Group ------------------- */

app.get('/api/thesis-posts', async (req, res) => {
  const posts = await ThesisPost.find().sort({ createdAt: -1 });
  res.json(posts);
});

app.post('/api/thesis-posts', async (req, res) => {
  const { topic, requirements, contact } = req.body;
  if (!topic || !requirements || !contact) return res.status(400).json({ error: 'Topic, requirements and contact are required' });

  const saved = await new ThesisPost(req.body).save();
  res.status(201).json(saved);
});

app.delete('/api/thesis-posts/:id', requireAdmin, async (req, res) => {
  await ThesisPost.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

/* ------------------- Start ------------------- */
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));