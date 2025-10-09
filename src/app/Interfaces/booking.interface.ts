export interface IBooking {
  _id: string; // MongoDB ObjectId as string
  customerId: string; // reference to User
  serviceId: string; // reference to Service
  serviceName: string; // reference to Service
  customerImage?: string; // optional profile picture
  price: number; // price at booking time
  transactionId: string; // from payment gateway
  paymentStatus: string;  // e.g., Paid, Pending,failed
  createdAt?: Date;
  updatedAt?: Date;
}
