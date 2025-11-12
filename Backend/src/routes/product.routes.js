import express from 'express';
import { Product } from '../models/Product.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// GET all / search  (supports DummyJSON compat via ?compat=dummy)
router.get('/', async (req, res) => {
  const {
    search = '',
    category,
    min,
    max,
    page = 1,
    limit = 12,
    compat // ← if 'dummy', we mimic DummyJSON shape
  } = req.query;

  const pageNum = Number(page) || 1;
  const limitNum = Number(limit) || 12;
  const skip = (pageNum - 1) * limitNum;

  const filter = { ...(category ? { category } : {}) };
  if (search) filter.$text = { $search: search };
  if (min || max) {
    filter.price = {
      ...(min ? { $gte: Number(min) } : {}),
      ...(max ? { $lte: Number(max) } : {}),
    };
  }

  const [items, total] = await Promise.all([
    Product.find(filter).skip(skip).limit(limitNum),
    Product.countDocuments(filter),
  ]);

  // Normal payload (your original)
  const normalPayload = {
    items,
    total,
    page: pageNum,
    pages: Math.ceil(total / limitNum),
  };

  // DummyJSON-like compat payload
  if (compat === 'dummy') {
    return res.json({
      products: items,      // <-- DummyJSON uses "products"
      total,                // total items available
      skip,                 // how many are skipped
      limit: limitNum       // page size
    });
  }

  // Default (original)
  res.json(normalPayload);
});
export default router;