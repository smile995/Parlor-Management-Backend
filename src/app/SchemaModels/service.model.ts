import { Schema, model } from "mongoose";
import { IService } from "../Interfaces/service.interface";

const serviceSchema = new Schema<IService>(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    duration: { type: String, required: true },
    image: { type: String, required: true },
    rating: { type: Number, default: 0 },
    totalOrder: { type: Number, default: 0 },
    products: { type: [String], default: [] },
    benefits: { type: [String], default: [] },
    availableStaff: { type: [String], default: [] },
    preparation: { type: String,  },
    isDeleted: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["Available", "Busy", "Unavailable"],
      default: "Available",
    },
  },
  { timestamps: true }
);

export const serviceModel = model<IService>("Service", serviceSchema);
