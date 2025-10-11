import mongoose, { Schema } from "mongoose";
import { IClientReview } from "../Interfaces/review.interface";

const reviewSchema = new Schema<IClientReview>(
  {
    _id: { type: String, required: true },

    comment: { type: String, required: true },
    customerId: { type: Schema.Types.ObjectId },
    serviceID: { type: Schema.ObjectId },
    serviceRating: { type: Number, required: true },
    staffRating: { type: Number, required: true },
    staffId: { type: Schema.ObjectId },
  },
  {
    timestamps: true, // automatically adds createdAt & updatedAt
  }
);

export const categoryModel = mongoose.model<IClientReview>(
  "Review",
  reviewSchema
);
