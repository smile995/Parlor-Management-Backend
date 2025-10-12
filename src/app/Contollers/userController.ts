import { Request, Response } from "express";
import { userServices } from "../Services/userServices";

const createUser = async (req: Request, res: Response) => {
  // Logic to create a user
  const user = req.body;
  const result = await userServices.createUserIntoDB(user);
  res.status(201).json({ message: "User created successfully", data: result });
};

export const userController = {
  createUser,
};
