import { Router } from 'express';
import { connectDatabase } from '../config/db.js';
import { CareerApplication } from '../models/CareerApplication.js';
import {
  cleanText,
  getMemoryRecords,
  isValidEmail,
  isValidPhone,
  saveMemoryRecord,
  verifyAdminPin
} from '../utils/storage.js';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const name = cleanText(req.body?.name, 120);
    const phone = cleanText(req.body?.phone, 30);
    const email = cleanText(req.body?.email, 160);
    const role = cleanText(req.body?.role, 140);
    const experience = cleanText(req.body?.experience, 120);
    const city = cleanText(req.body?.city || 'Remote / Delhi NCR', 100);
    const portfolio = cleanText(req.body?.portfolio, 400);
    const note = cleanText(req.body?.note, 2000);

    if (!name || !isValidPhone(phone) || !isValidEmail(email) || !role || !portfolio || !note) {
      return res.status(400).json({
        ok: false,
        error: 'Please fill in all required fields with a valid phone, email, and portfolio link.'
      });
    }

    const payload = { name, phone, email, role, experience, city, portfolio, note };
    const db = await connectDatabase();

    let savedRecord;
    if (db.connected) {
      savedRecord = await CareerApplication.create(payload);
    } else {
      savedRecord = saveMemoryRecord('careers', payload);
    }

    return res.status(201).json({
      ok: true,
      storage: db.mode,
      id: savedRecord._id,
      createdAt: savedRecord.createdAt,
      message: 'Application submitted. Shortlisted candidates get a response within 7 days.'
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: 'Unable to submit application right now. Please apply via WhatsApp.'
    });
  }
});

router.get('/', async (req, res) => {
  if (!verifyAdminPin(req)) {
    return res.status(401).json({ ok: false, error: 'Invalid Admin Passcode.' });
  }

  const db = await connectDatabase();
  const items = db.connected
    ? await CareerApplication.find().sort({ createdAt: -1 }).limit(100).lean()
    : getMemoryRecords('careers');

  return res.json({ ok: true, storage: db.mode, count: items.length, items });
});

export default router;
