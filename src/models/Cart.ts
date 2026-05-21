import { Schema, model, models, type InferSchemaType, type Model } from 'mongoose';

const cartItemSchema = new Schema(
  {
    product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true, min: 1 },
    variantLabel: { type: String, trim: true, default: '' }
  },
  { _id: false }
);

const cartSchema = new Schema(
  {
    user: { type: String, ref: 'User', required: true, unique: true, index: true },
    items: { type: [cartItemSchema], default: [] }
  },
  { timestamps: true }
);

cartSchema.index({ user: 1 }, { unique: true });

export type CartItemDocument = InferSchemaType<typeof cartItemSchema>;
export type CartDocument = InferSchemaType<typeof cartSchema>;
export type CartModel = Model<CartDocument>;

export const Cart = (models.Cart || model('Cart', cartSchema)) as CartModel;
