/**
 * Shared validation & memory-fallback store for Vercel serverless / local dev
 * when MONGODB_URI is not yet configured.
 */

const memoryStore = globalThis.__digitalPulseMemoryStore || {
  inquiries: [],
  careers: []
};
globalThis.__digitalPulseMemoryStore = memoryStore;

export function cleanText(value, maxLen = 500) {
  return String(value ?? '').trim().slice(0, maxLen);
}

export function isValidPhone(phone) {
  return cleanText(phone, 30).replace(/\D/g, '').length >= 10;
}

export function isValidEmail(email) {
  const trimmed = cleanText(email, 160);
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function verifyAdminPin(req) {
  const expected = process.env.ADMIN_PIN || 'MB9814';
  const provided = cleanText(req.headers['x-admin-pin'] || req.query.pin, 64);
  return provided === expected;
}

export function saveMemoryRecord(bucket, payload) {
  const record = {
    _id: `mem_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    ...payload,
    createdAt: new Date().toISOString()
  };
  memoryStore[bucket].unshift(record);
  if (memoryStore[bucket].length > 100) memoryStore[bucket].length = 100;
  return record;
}

export function getMemoryRecords(bucket) {
  return memoryStore[bucket];
}
