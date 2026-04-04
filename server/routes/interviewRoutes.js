import express from 'express';
import { startInterview, submitAnswer, getHistory, getHint, getStats } from '../controllers/interviewController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/start', protect, startInterview);
router.post('/submit', protect, submitAnswer);
router.get('/history', protect, getHistory);
router.post('/hint', protect, getHint);
// WHY: GET because we're only reading data, not sending any body
router.get('/stats', protect, getStats);

export default router;