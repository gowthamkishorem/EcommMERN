// src/seedDummy.js
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { Product } from './models/Product.js';

dotenv.config();

const DUMMY_URL = 'https://dummyjson.com/products?limit=200';

// simple slugify (unique with id suffix)
const slugify = (title, id) =>
  `${title}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') + `-${id}`;

async function fetchDummyProducts() {
  const res = await fetch(DUMMY_URL);
  if (!res.ok) throw new Error(`Failed to fetch DummyJSON: ${res.status}`);
  const data = await res.json();
  return data.products || [];
}

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to Mongo');

    const products = await fetchDummyProducts();

    // Optional: wipe existing products before seeding
    await Product.deleteMany({});
    console.log(`Cleared existing products.`);

    const docs = products.map(p => ({
      title: p.title,
      slug: slugify(p.title, p.id),
      description: p.description ?? '',
      image: p.thumbnail || (Array.isArray(p.images) ? p.images[0] : ''),
      price: Number(p.price) || 0,
      stock: Number(p.stock) || 0,
      category: p.category || 'misc',
    }));

    const inserted = await Product.insertMany(docs, { ordered: false });
    console.log(`Inserted ${inserted.length} products from DummyJSON ✅`);
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected');
  }
}

run();
