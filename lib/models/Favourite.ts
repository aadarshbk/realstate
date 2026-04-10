import mongoose, { Schema, Document } from 'mongoose';

export interface IFavourite extends Document {
  userId: mongoose.Types.ObjectId;
  propertyId: string;
  propertyName: string;
  propertyAddress: string;
  propertyPrice: number;
  createdAt: Date;
}

const FavouriteSchema: Schema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    propertyId: {
      type: String,
      required: [true, 'Property ID is required'],
    },
    propertyName: {
      type: String,
      required: [true, 'Property name is required'],
    },
    propertyAddress: {
      type: String,
      required: [true, 'Property address is required'],
    },
    propertyPrice: {
      type: Number,
      required: [true, 'Property price is required'],
    },
  },
  {
    timestamps: true,
  }
);

FavouriteSchema.index({ userId: 1, propertyId: 1 }, { unique: true });

export default mongoose.models.Favourite || mongoose.model<IFavourite>('Favourite', FavouriteSchema);
