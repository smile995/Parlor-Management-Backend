import mongoose, { Schema } from "mongoose";
import { IPackage } from "../Interfaces/package.interface";

const packageSchema = new Schema<IPackage>(
  {
    _id: { type: String, required: true },
    name: { type: String, required: true },
    servicesNames: { type: [String], required: true },
    availableStaff: { type: [String], required: false },
    description: { type: String, required: true },
    totalPrice: { type: Number, required: true },
    benefits: { type: [String], required: false },
    discount: { type: Number, required: false, default: 0 },
    duration: { type: String, required: true },
    image: { type: String, required: true },
    rating: { type: Number, required: false, default: 0 },
    totalBookings: { type: Number, required: false, default: 0 },
    products: { type: [String], required: false },
    preparation: { type: String, required: false },
    status: { type: String, required: false, default: "Active" },
    isDeleted: { type: Boolean, default: false },
  },
  {
    timestamps: true, // automatically adds createdAt & updatedAt
  }
);

export const packageModel = mongoose.model<IPackage>("Package", packageSchema);