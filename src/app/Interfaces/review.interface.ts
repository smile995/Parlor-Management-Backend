export interface IClientReview {
  _id: string; // MongoDB ObjectId as string
  customerName: string;
  customerImage?: string; // optional profile picture
  profession: string; // e.g., Student, Engineer
  serviceRating: number; // 1–5 stars
  staffRating: number; // 1–5 stars
  serviceName: string; // e.g., Haircut, Facial
  staffName: string;  // e.g., John Doe
  comment: string; // detailed feedback
  createdAt?: Date;
  updatedAt?: Date;
}
