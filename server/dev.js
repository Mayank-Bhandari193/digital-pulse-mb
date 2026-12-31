import 'dotenv/config';
import app from './app.js';

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log(`[API] The Digital Pulse MB Express server listening on http://localhost:${PORT}`);
});
