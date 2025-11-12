//cart routes

import express from 'express';
import { Cart } from '../models/Cart.js';
import { Product } from '../models/Product.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

const getCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId }).populate('items.product');
  if (!cart) cart = await Cart.create({ user: userId, items: [] });
  return cart;
};

// Get cart
router.get('/', auth, async (req, res) => {
  const cart = await getCart(req.user.id);
  res.json(cart);
});

// Add item
router.post('/add', auth, async (req, res) => {
  const { productId, qty = 1 } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  const cart = await getCart(req.user.id);
  const idx = cart.items.findIndex((i) => i.product.equals(productId));
  if (idx > -1) cart.items[idx].qty += qty;
  else cart.items.push({ product: productId, qty });
  await cart.save();
  res.status(201).json(await getCart(req.user.id));
});

// Update qty
router.patch('/item/:productId', auth, async (req, res) => {
  const { qty } = req.body;
  const cart = await getCart(req.user.id);
  const item = cart.items.find(
    (i) =>
      i.product._id?.toString() === req.params.productId ||
      i.product.toString() === req.params.productId
  );
  if (!item) return res.status(404).json({ message: 'Item not found' });
  if (qty <= 0)
    cart.items = cart.items.filter((i) => i !== item);
  else item.qty = qty;
  await cart.save();
  res.json(await getCart(req.user.id));
});

// Remove item
router.delete('/item/:productId', auth, async (req, res) => {
  const cart = await getCart(req.user.id);
  cart.items = cart.items.filter(
    (i) =>
      i.product._id?.toString() !== req.params.productId &&
      i.product.toString() !== req.params.productId
  );
  await cart.save();
  res.json(await getCart(req.user.id));
});

// Clear
router.delete('/clear', auth, async (req, res) => {
  const cart = await getCart(req.user.id);
  cart.items = [];
  await cart.save();
  res.json(cart);
});

export default router;
