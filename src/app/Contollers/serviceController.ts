import { Request, Response } from "express";
import { serviceServices } from "../Services/serviceServices";

const createService = async (req: Request, res: Response) => {
  try {
    const service = req.body;
    const result = await serviceServices.createServiceIntoDB(service);
    res
      .send({
        message: "Service created successfully",
        data: result,
      })
      .sendStatus(200);
  } catch (error) {
    res.send(error);
  }
};
const getAllServives = async (req: Request, res: Response) => {
  try {
    const result = await serviceServices.getAllServices();
    res
      .send({
        message: "Services fetched successfully",
        data: result,
      })
      .sendStatus(200);
  } catch (error) {
    res.send(error);
  }
};
const getServivesById = async (req: Request, res: Response) => {
  const id = req?.params?.id;
  try {
    const result = await serviceServices.getServiceByID(id);
    res
      .send({
        message: "Service fetched successfully",
        data: result,
      })
      .sendStatus(200);
  } catch (error) {
    res.send(error);
  }
};
const deleteServivesById = async (req: Request, res: Response) => {
  const id = req?.params?.id;
  try {
    const result = await serviceServices.deletedServiceByID(id);
    res
      .send({
        message: "Service Deleted successfully",
        data: result,
      })
      .sendStatus(200);
  } catch (error) {
    res.send(error);
  }
};
const updateService = async (req: Request, res: Response) => {
  const id = req?.params?.id;
  const updatedService = req.body;
  try {
    const result = await serviceServices.updateService(id, updatedService);
    res
      .send({
        message: "Service updated successfully",
        data: result,
      })
      .sendStatus(200);
  } catch (error) {
    res.send(error);
  }
};
export const serviceControllers = {
  createService,
  getAllServives,
  getServivesById,
  deleteServivesById,
  updateService,
};
