
import { IPackage } from "../Interfaces/package.interface";
import { packageModel } from "../SchemaModels/package.model";

const createPackages = async (comboPackage: IPackage) => {
  try {
    const isExist = await packageModel.findOne({ name: comboPackage.name });
    if (isExist) {
      throw new Error("Package already exists");
    } else {
      const result = await packageModel.create(comboPackage);
      return result;
    }
  } catch (error) {
    throw error;
  }
};

const getAllPackages = async () => {
  try {
    const result = await packageModel.find({ isDeleted: false });
    return result;
  } catch (error) {
    throw error;
  }
};
const getSinglePackage = async (id: String) => {
  try {
    const result = await packageModel.findById(id);
    return result;
  } catch (error) {
    throw error;
  }
};
const deleteSinglePackage = async (id: String) => {
  try {
    const isExist = await packageModel .findById(id);
    if (!isExist) {
      throw new Error("Package not found");
    } else {
      const result = await packageModel.findByIdAndUpdate(
        id,
        { isDeleted: true },
        { new: true }
      );
      return result;
    }
  } catch (error) {
    throw error;
  }
};
const updatePackage = async (id: String, packages: Partial<IPackage>) => {
  try {
    const isExist = await packageModel.findById(id);
    if (!isExist) {
      throw new Error("Package not found");
    } else {
      const result = await packageModel.findByIdAndUpdate(
        id,
        { $set: packages },
        { new: true }
      );
      return result;
    }
  } catch (error) {
    throw error;
  }
};

export const packageServices = {
  createPackages,
  getAllPackages,
  getSinglePackage,
  deleteSinglePackage,
  updatePackage
};
