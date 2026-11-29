import express from 'express';
import { answer } from '../lib/chat.js';

const router = express.Router();

router.post('/chat', async (req, res) => {
  const { status, body } = await answer(req.body?.message);
  res.status(status).json(body);
});

export default router;
