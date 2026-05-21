import { Schema, model, models, type InferSchemaType, type Model } from 'mongoose';

const wishlistSchema = new Schema(
  {
    user: { type: String, ref: 'User', required: true, unique: true, index: true },
    products: [{ type: Schema.Types.ObjectId, ref: 'Product', required: true }]
  },
  { timestamps: true }
);

wishlistSchema.index({ user: 1 }, { unique: true });

export type WishlistDocument = InferSchemaType<typeof wishlistSchema>;
export type WishlistModel = Model<WishlistDocument>;

export const Wishlist = (models.Wishlist || model('Wishlist', wishlistSchema)) as WishlistModel;
