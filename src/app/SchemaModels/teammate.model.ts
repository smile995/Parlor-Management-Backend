import mongoose, { Schema } from "mongoose";
import { ITeammate } from "../Interfaces/teammate.interface";

const teammateSchema = new Schema<ITeammate>(
  {
    _id: { type: String, required: true },
    age: { type: Number, required: true },
    name: { type: String, required: true },
    bio: { type: String, required: true },
    contact: { type: String, required: true },
    expertIn: { type: [String], required: true },
    experience: { type: String, required: true },
    availableDays: {
      type: [String],
      enum: [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ],
      default: ["Saturday", "Monday", "Wednesday", "Thursday", "Friday"],
    },
    gender: { type: String, required: true },
    isWorking: { type: Boolean, required: true },
    photo: { type: String, required: true },
    rating: { type: Number, required: true, default: 0 },
    status: {
      type: String,
      enum: ["Available", "Busy", "On Leave"],
      default: "Available",
    }, // e.g., 'Active', 'Inactive', 'Pending'
  },
  {
    timestamps: true, // automatically adds createdAt & updatedAt
  }
);
export const TeammateModel = mongoose.model<ITeammate>(
  "Teammate",
  teammateSchema
);
