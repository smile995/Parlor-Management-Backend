export interface IService {
  _id?: string; // or string if coming from MongoDB ObjectId
  name: string;
  description: string;
  category: string; // e.g., Hair, Skin, Nails
  price: number;
  discount?: number; // optional, some services may not have discount
  duration: string; // "50 min", "1 hr"
  image: string; // image URL or path
  rating?: number; // optional, if no reviews yet
  totalOrder?: number; // optional, total bookings count
  products?: string[]; // products used in the service
  benefits?: string[]; // customer benefits
  availableStaff?: string[]; // staff names for booking
  isDeleted?: boolean; // soft delete flag
  preparation?: string; // instructions for customer
  status?: "Available" | "Busy"| "Unavailable"; // service availability
  createdAt?: Date;
  updatedAt?: Date;
}
