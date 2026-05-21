import { Schema, model, models, type InferSchemaType, type Model } from 'mongoose';

const addressSchema = new Schema(
  {
    label: { type: String, trim: true, default: 'Home' },
    fullName: { type: String, required: true, trim: true },
    line1: { type: String, required: true, trim: true },
    line2: { type: String, trim: true, default: '' },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    postalCode: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true },
    phone: { type: String, trim: true, default: '' },
    isDefault: { type: Boolean, default: false }
  },
  { _id: false }
);

const userSchema = new Schema(
  {
    _id: { type: String, default: () => crypto.randomUUID() },
    name: { type: String, required: true, trim: true, index: true },
    email: { type: String, required: true, trim: true, lowercase: true, unique: true, index: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ['user', 'admin'], default: 'user', index: true },
    addresses: { type: [addressSchema], default: [] }
  },
  { timestamps: true }
);

userSchema.index({ email: 1 }, { unique: true });

export type UserAddress = InferSchemaType<typeof addressSchema>;
export type UserDocument = InferSchemaType<typeof userSchema>;
export type UserModel = Model<UserDocument>;

export const User = (models.User || model('User', userSchema)) as UserModel;
