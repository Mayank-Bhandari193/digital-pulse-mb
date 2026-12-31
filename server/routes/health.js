import { Router } from 'express';
import { connectDatabase } from '../config/db.js';

const router = Router();

router.get('/', async (_req, res) => {
  const db = await connectDatabase();
  res.json({
    ok: true,
    service: 'The Digital Pulse MB API',
    stack: 'MERN (MongoDB, Express, React, Node.js)',
    database: db.mode,
    timestamp: new Date().toISOString()
  });
});

export default router;
