export interface ITeammate {
  _id: number;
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
  status: string; 
  createdAt?: Date;
  updatedAt?: Date;
}
 