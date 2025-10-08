export interface IClientReview {
  _id: string; // MongoDB ObjectId as string
  customerName: string;
  customerImage?: string; // optional profile picture
  profession: string; // e.g., Student, Engineer
  rating: number; // 1–5 stars
  comment: string;
  date: string; // ISO string or formatted date
}
