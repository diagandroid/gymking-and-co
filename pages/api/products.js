import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
let client;
let db;

async function connectDB() {
  if (client) return db;
  
  client = new MongoClient(uri);
  await client.connect();
  db = client.db('gymking');
  return db;
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const database = await connectDB();
    const products = await database.collection('products').find({}).toArray();
    res.status(200).json(products);
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({ error: 'Failed to fetch products', message: error.message });
  }
}
