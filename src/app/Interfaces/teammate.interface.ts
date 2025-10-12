export interface ITeammate {
  _id: string;
  name: string;
  age: number;
  gender: string;
  experience: string;
  expertIn: string[];
  rating: number;
  availableDays: string[];
  contact: string;
  photo: string;
  bio: string;
  isWorking: boolean;
  status: "Available" | "Busy" | "On Leave";
  createdAt?: Date;
  updatedAt?: Date;
}
