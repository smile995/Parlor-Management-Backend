import mongoose, { Schema } from "mongoose";
import { IBooking } from "../Interfaces/booking.interface";

// Mongoose Schema
const BookingSchema: Schema = new Schema<IBooking>(
  {
    customerId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    serviceId: {
      type: Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },
    serviceName: {
      type: String,
      required: true,
      trim: true,
    },
    customerImage: {
      type: String,
      default: null,
    },
    price: {
      type: Number,
      required: true,
    },
    transactionId: {
      type: String,
      required: true,
      unique: true,
    },
    paymentStatus: {
      type: String,
      enum: ["Paid", "Pending", "Failed"],
      default: "Pending",
    },
    status: {
      type: String,
      enum: ["Pending", "Complete", "Cancled"],
      default: "Pending",
    },
  },
  {
    timestamps: true, // automatically adds createdAt & updatedAt
  }
);

export  const bookingModel= mongoose.model<IBooking>("Booking", BookingSchema);
