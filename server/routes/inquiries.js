import { Router } from 'express';
import { connectDatabase } from '../config/db.js';
import { Inquiry } from '../models/Inquiry.js';
import {
  cleanText,
  getMemoryRecords,
  isValidPhone,
  saveMemoryRecord,
  verifyAdminPin
} from '../utils/storage.js';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const name = cleanText(req.body?.name, 120);
    const phone = cleanText(req.body?.phone, 30);
    const business = cleanText(req.body?.business, 140);
    const service = cleanText(req.body?.service, 160);
    const plan = cleanText(req.body?.plan, 160);
    const urgent = Boolean(req.body?.urgent);
    const message = cleanText(req.body?.message, 2000);
    const source = cleanText(req.body?.source || 'website-contact', 60);

    if (!name || !isValidPhone(phone) || !service) {
      return res.status(400).json({
        ok: false,
        error: 'Please provide your name, a valid 10-digit phone/WhatsApp number, and select a service.'
      });
    }

    const payload = { name, phone, business, service, plan, urgent, message, source };
    const db = await connectDatabase();

    let savedRecord;
    if (db.connected) {
      savedRecord = await Inquiry.create(payload);
    } else {
      savedRecord = saveMemoryRecord('inquiries', payload);
    }

    return res.status(201).json({
      ok: true,
      storage: db.mode,
      id: savedRecord._id,
      createdAt: savedRecord.createdAt,
      message: 'Project brief saved successfully.'
    });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: 'Unable to save inquiry right now. Please try WhatsApp directly.'
    });
  }
});

router.get('/', async (req, res) => {
  if (!verifyAdminPin(req)) {
    return res.status(401).json({ ok: false, error: 'Invalid Admin PIN.' });
  }

  const db = await connectDatabase();
  const items = db.connected
    ? await Inquiry.find().sort({ createdAt: -1 }).limit(100).lean()
    : getMemoryRecords('inquiries');

  return res.json({ ok: true, storage: db.mode, count: items.length, items });
});

export default router;
