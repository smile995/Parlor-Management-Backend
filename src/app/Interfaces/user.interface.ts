export interface IUser {
  _id: string; // MongoDB ObjectId as string
  name: string;
  email: string;
  password: string; // hashed password
  role: 'Customer' | 'Admin' | 'Staff'; // user roles
  profileImage?: string; // optional profile picture
  phone?: string; // optional phone number
  address?: string; // optional address
  createdAt?: Date;
  updatedAt?: Date;
}