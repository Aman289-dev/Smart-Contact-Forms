import { Router, type Request, type Response } from 'express';
import { createContactMessage } from '../services/contactService';

const router = Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post('/', async (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body ?? {};

  if (typeof name !== 'string' || name.trim().length === 0) {
    res.status(400).json({ error: 'name is required' });
    return;
  }
  if (typeof email !== 'string' || !EMAIL_RE.test(email.trim())) {
    res.status(400).json({ error: 'a valid email is required' });
    return;
  }
  if (typeof subject !== 'string' || subject.trim().length === 0) {
    res.status(400).json({ error: 'subject is required' });
    return;
  }
  if (typeof message !== 'string' || message.trim().length === 0) {
    res.status(400).json({ error: 'message is required' });
    return;
  }

  const doc = await createContactMessage({ name, email, subject, message });
  res.status(201).json(doc);
});

export default router;
