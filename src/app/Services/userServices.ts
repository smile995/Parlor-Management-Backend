import { IUser } from "../Interfaces/user.interface";

const createUserIntoDB = async (userData: IUser) => {
  return "User creation logic here";
}


export const userServices = {
  createUserIntoDB,
};