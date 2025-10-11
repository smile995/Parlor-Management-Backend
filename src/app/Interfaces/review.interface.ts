import { ObjectId } from "mongoose";

export interface IClientReview {
  _id: string; // MongoDB ObjectId as string
  customerId: Object;
  serviceRating: number; // 1–5 stars
  staffRating: number; // 1–5 stars
  serviceID: ObjectId; // e.g., Haircut, Facial
  staffId: ObjectId;  // e.g., John Doe
  comment: string; // detailed feedback
  createdAt?: Date;
  updatedAt?: Date;
}
