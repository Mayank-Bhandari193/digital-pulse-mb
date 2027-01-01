import { Router } from 'express';
import { cleanText } from '../utils/storage.js';

const router = Router();

const PROTECTED_REPOS = {
  'digital-pulse-3d': 'https://github.com/Mayank-Bhandari193/digital-pulse-mb',
  loop11: 'https://github.com/Mayank-Bhandari193/loop11',
  'trust-group-cms': 'https://github.com/Mayank-Bhandari193/trust-group-foundation-option3',
  'bookstore-mern': 'https://github.com/Mayank-Bhandari193/bookStoreApp'
};

router.post('/unlock', (req, res) => {
  const expected = process.env.CODE_ACCESS_PIN || process.env.ADMIN_PIN || 'MB9814';
  const provided = cleanText(req.body?.pin || req.headers['x-admin-pin'], 64);

  if (!provided || provided !== expected) {
    return res.status(401).json({
      ok: false,
      error: 'Invalid access code. Request client/recruiter code via WhatsApp.'
    });
  }

  return res.json({
    ok: true,
    repos: PROTECTED_REPOS
  });
});

export default router;
