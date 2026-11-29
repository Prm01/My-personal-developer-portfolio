// Vercel serverless function: POST /api/ai/chat
// Same logic as the Express route, so local dev and Render behave the same.
import { answer } from '../../server/lib/chat.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Use POST' });
  }
  const { status, body } = await answer(req.body?.message);
  return res.status(status).json(body);
}
