import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: String,
    image: String,
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 0 },
    category: String,
  },
  { timestamps: true }
);

productSchema.index({ title: 'text', description: 'text', category: 'text' });

export const Product = mongoose.model('Product', productSchema);
