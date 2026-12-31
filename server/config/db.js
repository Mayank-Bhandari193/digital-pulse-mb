import mongoose from 'mongoose';

const globalCache = globalThis.__mongooseCache || { conn: null, promise: null };
globalThis.__mongooseCache = globalCache;

/**
 * Connects to MongoDB using a cached promise for Vercel serverless reuse.
 * Returns { connected: boolean, mode: 'mongodb' | 'memory-fallback', reason?: string }.
 */
export async function connectDatabase() {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    return {
      connected: false,
      mode: 'memory-fallback',
      reason: 'MONGODB_URI is not configured'
    };
  }

  if (globalCache.conn && mongoose.connection.readyState === 1) {
    return { connected: true, mode: 'mongodb' };
  }

  if (!globalCache.promise) {
    globalCache.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 5000
      })
      .then((instance) => instance);
  }

  try {
    globalCache.conn = await globalCache.promise;
    return { connected: true, mode: 'mongodb' };
  } catch (error) {
    globalCache.promise = null;
    return {
      connected: false,
      mode: 'memory-fallback',
      reason: error.message
    };
  }
}
