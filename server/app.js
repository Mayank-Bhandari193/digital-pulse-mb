import express from 'express';
import cors from 'cors';
import healthRouter from './routes/health.js';
import packagesRouter from './routes/packages.js';
import inquiriesRouter from './routes/inquiries.js';
import careersRouter from './routes/careers.js';
import projectsRouter from './routes/projects.js';

const app = express();

app.use(cors());
app.use(express.json({ limit: '256kb' }));

app.use('/api/health', healthRouter);
app.use('/api/packages', packagesRouter);
app.use('/api/inquiries', inquiriesRouter);
app.use('/api/careers', careersRouter);
app.use('/api/projects', projectsRouter);

app.use('/api', (_req, res) => {
  res.status(404).json({ ok: false, error: 'API endpoint not found.' });
});

export default app;
