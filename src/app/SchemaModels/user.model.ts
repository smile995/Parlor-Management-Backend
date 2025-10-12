import mongoose, { Schema } from "mongoose";
import { IUser } from "../Interfaces/user.interface";

const userSchema = new Schema<IUser>(
  {
    _id: { type: String, required: true },
     name: { type: String, required: true },
     email: { type: String, required: true, unique: true },
     password: { type: String, required: true },
     role: { type: String, enum: ['Customer', 'Admin', 'Staff'], required: true,default:'Customer' },
     profileImage: { type: String },
     phone: { type: String },
     address: { type: String },
  },
  {
    timestamps: true, // automatically adds createdAt & updatedAt
  }
);

export const categoryModel = mongoose.model<IUser>(
  "User",
  userSchema
);
