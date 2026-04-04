// WHY: express Router lets us define route groups separately from index.js
// keeps index.js clean — it just mounts routes, not defines them
import express from 'express';
import { register, login } from '../controllers/authController.js';

const router = express.Router();

// WHY: POST because we are sending sensitive data in the request body
// never use GET for login/register — GET requests expose data in the URL
router.post('/register', register);
router.post('/login', login);

export default router;