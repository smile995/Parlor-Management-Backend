interface IUser {
  _id: string; // MongoDB ObjectId as string
  name: string;
  email: string;
  password: string; // hashed password
  role: 'customer' | 'admin' | 'staff'; // user roles
  profileImage?: string; // optional profile picture
  phone?: string; // optional phone number
  address?: string; // optional address
  createdAt?: Date;
  updatedAt?: Date;
}