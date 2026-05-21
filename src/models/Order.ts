import { Schema, model, models, type InferSchemaType, type Model } from 'mongoose';

const orderItemSchema = new Schema(
  {
    product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1 },
    variantLabel: { type: String, trim: true, default: '' }
  },
  { _id: false }
);

const shippingAddressSchema = new Schema(
  {
    fullName: { type: String, required: true, trim: true },
    line1: { type: String, required: true, trim: true },
    line2: { type: String, trim: true, default: '' },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    postalCode: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true },
    phone: { type: String, trim: true, default: '' }
  },
  { _id: false }
);

const orderSchema = new Schema(
  {
    user: { type: String, ref: 'User', required: true, index: true },
    products: { type: [orderItemSchema], default: [] },
    currency: { type: String, default: 'USD' },
    totalPrice: { type: Number, required: true, min: 0 },
    shipping: { type: Number, default: 0, min: 0 },
    tax: { type: Number, default: 0, min: 0 },
    paymentStatus: { type: String, enum: ['pending', 'authorized', 'paid', 'failed', 'refunded'], default: 'pending', index: true },
    orderStatus: { type: String, enum: ['draft', 'processing', 'shipped', 'delivered', 'cancelled'], default: 'draft', index: true },
    paymentMethod: { type: String, enum: ['card', 'apple_pay', 'paypal', 'checkout'], default: 'card' },
    stripeSessionId: { type: String, index: true, unique: true, sparse: true },
    stripePaymentIntentId: { type: String, index: true, unique: true, sparse: true },
    customerEmail: { type: String, trim: true, lowercase: true, default: '' },
    receiptEmail: { type: String, trim: true, lowercase: true, default: '' },
    shippingAddress: { type: shippingAddressSchema, required: true },
    notes: { type: String, trim: true, default: '' }
  },
  { timestamps: true }
);

orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.index({ stripeSessionId: 1 }, { unique: true, sparse: true });
orderSchema.index({ stripePaymentIntentId: 1 }, { unique: true, sparse: true });

export type OrderItem = InferSchemaType<typeof orderItemSchema>;
export type ShippingAddress = InferSchemaType<typeof shippingAddressSchema>;
export type OrderDocument = InferSchemaType<typeof orderSchema>;
export type OrderModel = Model<OrderDocument>;

export const Order = (models.Order || model('Order', orderSchema)) as OrderModel;
