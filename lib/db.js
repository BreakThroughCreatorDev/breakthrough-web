import { MongoClient } from 'mongodb';

// Server-only MongoDB helper. Settings come from .env.local (or Vercel env vars):
//   MONGODB_URI  connection string, e.g. from MongoDB Atlas
//   MONGODB_DB   database name
//   DB_MOCK      "true" = don't connect; just log what would be saved

const env = (k, fallback = '') => process.env[k] ?? fallback;
const isMock = () => env('DB_MOCK', 'true') === 'true';

// Reuse one client across requests (and across hot reloads in dev),
// which matters on serverless hosts like Vercel.
const g = globalThis;
function getClient() {
  const uri = env('MONGODB_URI');
  if (!uri) throw new Error('MONGODB_URI is not set');
  if (!g._mongoClientPromise) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
    g._mongoClientPromise = client.connect().catch((err) => {
      g._mongoClientPromise = undefined; // allow a retry on the next request
      throw err;
    });
  }
  return g._mongoClientPromise;
}

export async function getDb() {
  const client = await getClient();
  return client.db(env('MONGODB_DB', 'breakthrough'));
}

// Stores one contact-form enquiry in the "enquiries" collection.
export async function saveEnquiry(enquiry) {
  const doc = { ...enquiry, status: 'new', createdAt: new Date() };

  if (isMock()) {
    console.log('[db:mock] Enquiry not stored (DB_MOCK=true):', { name: doc.name, email: doc.email, createdAt: doc.createdAt });
    return { stored: false };
  }

  const db = await getDb();
  const res = await db.collection('enquiries').insertOne(doc);
  return { stored: true, id: res.insertedId.toString() };
}
