import { IService } from "../Interfaces/service.interface";
import { serviceModel } from "../SchemaModels/service.model";

const createServiceIntoDB = async (service: IService) => {
  try {
    const result = await serviceModel.create(service);
    return result;
  } catch (error) {
    return error;
  }
};
const getAllServices = async () => {
  const filter = {
    isDeleted: false,
    status: { $in: ["Available", "Busy"] },
  };
  try {
    const result = await serviceModel.find(filter).lean();
    return result;
  } catch (error) {
    return error;
  }
};
const getServiceByID = async (id: String) => {
  try {
    const result = await serviceModel.findById({ _id: id }).lean();
    return result;
  } catch (error) {
    return error;
  }
};
const deletedServiceByID = async (id: String) => {
  try {
    const result = await serviceModel.findByIdAndUpdate(
      { _id: id },
      { isDeleted: true },
      { new: true }
    );
    return result;
  } catch (error) {
    return error;
  }
};
const updateService = async (id: String, service: Partial<IService>) => {
  try {
    const result = await serviceModel.findByIdAndUpdate(
      id,
      { $set: service },
      { new: true, runValidators: true }
    );
    return result;
  } catch (error) {
    return error;
  }
};

export const serviceServices = {
  createServiceIntoDB,
  getAllServices,
  deletedServiceByID,
  getServiceByID,
  updateService,
};
