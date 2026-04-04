import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import authRoutes from './routes/authRoutes.js';
import interviewRoutes from './routes/interviewRoutes.js';
import connectDB from './config/db.js';

const app = express();

// WHY: Render uses a reverse proxy — we must trust it
// otherwise express-rate-limit throws an error
app.set('trust proxy', 1);

app.use(express.json());

app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://devprep-ai-one.vercel.app'
  ],
  credentials: true
}));

// WHY: create a limiter — 50 requests per 15 minutes per IP
const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 50,
  message: {
    message: 'Too many requests, please try again after 15 minutes'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// WHY: only apply rate limiting to AI routes
app.use('/api/interview', aiLimiter);

app.use('/api/auth', authRoutes);
app.use('/api/interview', interviewRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'DevPrep AI API is running' });
});

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });