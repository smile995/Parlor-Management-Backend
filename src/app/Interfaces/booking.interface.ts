import { ObjectId } from "mongoose";

export interface IBooking {
  _id: string; // MongoDB ObjectId as string
  customerId: ObjectId; // reference to User
  serviceId: ObjectId; // reference to Service
  serviceName: string; // reference to Service
  customerImage?: string; // optional profile picture
  price: number; // price at booking time
  transactionId: string; // from payment gateway
  paymentStatus: string;  // e.g., Paid, Pending,failed
  status?: string; // e.g., confirmed, completed, canceled
  createdAt?: Date;
  updatedAt?: Date;
}
