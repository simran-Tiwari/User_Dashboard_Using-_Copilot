import mongoose, { Schema, Document } from 'mongoose';

export interface IItem extends Document {
  title: string;
  description: string;
  status: 'active' | 'completed' | 'archived';
  ownerUserId: string;
  createdAt?: Date;
}

const ItemSchema = new Schema<IItem>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, enum: ['active', 'completed', 'archived'], required: true },
    ownerUserId: { type: String, required: true },
  },
  { timestamps: true }
);

export const Item = mongoose.models.Item || mongoose.model<IItem>('Item', ItemSchema);
