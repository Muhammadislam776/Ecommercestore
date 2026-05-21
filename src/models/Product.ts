import { Schema, model, models, type InferSchemaType, type Model } from 'mongoose';

const variantSchema = new Schema(
  {
    sku: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    options: { type: Map, of: String, default: {} },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0 },
    isDefault: { type: Boolean, default: false }
  },
  { _id: false }
);

const productSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, index: true },
    slug: { type: String, required: true, trim: true, lowercase: true, unique: true, index: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    images: { type: [String], default: [] },
    category: { type: String, required: true, trim: true, index: true },
    stock: { type: Number, required: true, min: 0, default: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5, index: true },
    variants: { type: [variantSchema], default: [] },
    isActive: { type: Boolean, default: true, index: true }
  },
  { timestamps: true }
);

productSchema.index({ title: 'text', description: 'text', category: 'text' });
productSchema.index({ slug: 1 }, { unique: true });
productSchema.index({ title: 1 });

export type ProductVariant = InferSchemaType<typeof variantSchema>;
export type ProductDocument = InferSchemaType<typeof productSchema>;
export type ProductModel = Model<ProductDocument>;

export const Product = (models.Product || model('Product', productSchema)) as ProductModel;
