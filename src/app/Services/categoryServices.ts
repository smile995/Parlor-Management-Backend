import { ICategory } from "../Interfaces/categories.interface";
import { categoryModel } from "../SchemaModels/category.model";

const createCategory = async (category: ICategory) => {
  try {
    const isExist = await categoryModel.findOne({ name: category.name });
    if (isExist) {
      throw new Error("Category already exists");
    } else {
      const result = await categoryModel.create(category);
      return result;
    }
  } catch (error) {
    throw error;
  }
};
const getAllCategory = async () => {
  try {
    const result = await categoryModel.find({ isDeleted: false });
    return result;
  } catch (error) {
    throw error;
  }
};
const getSingleCategory = async (id: String) => {
  try {
    const result = await categoryModel.findById(id);
    return result;
  } catch (error) {
    throw error;
  }
};
const deleteSingleCategory = async (id: String) => {
  try {
    const isExist = await categoryModel.findById(id);
    if (!isExist) {
      throw new Error("Category not found");
    } else {
      const result = await categoryModel.findByIdAndUpdate(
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
const updateCategory = async (id: String, category: Partial<ICategory>) => {
  try {
    const isExist = await categoryModel.findById(id);
    if (!isExist) {
      throw new Error("Category not found");
    } else {
      const result = await categoryModel.findByIdAndUpdate(
        id,
        { $set: category },
        { new: true }
      );
      return result;
    }
  } catch (error) {
    throw error;
  }
};

export const categoryServices = {
  createCategory,
  getAllCategory,
  getSingleCategory,
  deleteSingleCategory,
  updateCategory,
};
