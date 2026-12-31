import { Router } from 'express';
import { PACKAGE_CATALOG } from '../data/catalog.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({
    ok: true,
    ...PACKAGE_CATALOG
  });
});

export default router;
