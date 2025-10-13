import { Schema } from "mongoose";
import { ICategory } from "../Interfaces/categories.interface";
import mongoose from "mongoose";

const CategorySchema = new Schema<ICategory>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    description: { type: String, required: false, trim: true },
    packageCount: { type: Number, default: 0 },
    serviceCount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
   
  },
  {
    timestamps: true, // automatically adds createdAt & updatedAt
  }
);

export const categoryModel = mongoose.model<ICategory>(
  "Category",
  CategorySchema
);
