import { Request, Response } from "express";
import { serviceServices } from "../Services/serviceServices";
import { packageServices } from "../Services/packageServices";

const createPackages = async (req: Request, res: Response) => {
  try {
    const comboPackage = req.body;
    const result = await packageServices.createPackages(comboPackage);
    res
      .send({
        message: "Package created successfully",
        data: result,
      })
      .sendStatus(200);
  } catch (error) {
    res.send(error);
  }
};
const getAllPackages = async (req: Request, res: Response) => {
  try {
    const result = await packageServices.getAllPackages();
    res
      .send({
        message: "Packages fetched successfully",
        data: result,
      })
      .sendStatus(200);
  } catch (error) {
    res.send(error);
  }
};
const getPackagesById = async (req: Request, res: Response) => {
  const id = req?.params?.id;
  try {
    const result = await packageServices.getSinglePackage(id);
    res
      .send({
        message: "Package fetched successfully",
        data: result,
      })
      .sendStatus(200);
  } catch (error) {
    res.send(error);
  }
};
const deletePackagesById = async (req: Request, res: Response) => {
  const id = req?.params?.id;
  try {
    const result = await packageServices.deleteSinglePackage(id)
    res
      .send({
        message: "Package Deleted successfully",
        data: result,
      })
      .sendStatus(200);
  } catch (error) {
    res.send(error);
  }
};
const updatePackages = async (req: Request, res: Response) => {
  const id = req?.params?.id;
  const updatedPackage = req.body;
  try {
    const result = await packageServices.updatePackage(id, updatedPackage);
    res
      .send({
        message: "Package updated successfully",
        data: result,
      })
      .sendStatus(200);
  } catch (error) {
    res.send(error);
  }
};
export const packageControllers = {
  createPackages,
  getAllPackages,
  getPackagesById,
  deletePackagesById,
  updatePackages,
};
