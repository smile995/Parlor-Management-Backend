import { Request, Response } from "express";
import { categoryServices } from "../Services/categoryServices";

const createCategory = async (req: Request, res: Response) => {
  const category = req.body;
  const result = await categoryServices.createCategory(category);
  res.status(200).json({
    message: "Category created successfully",
    data: result,
  });
};
const getCategories = async (req: Request, res: Response) => {
  const result = await categoryServices.getAllCategory();
  res.status(200).json({
    message: "Categories are retrived successfully",
    data: result,
  });
};
const getCategoryById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await categoryServices.getSingleCategory(id);
  res.status(200).json({
    message: "Category retrived successfully",
    data: result,
  });
};
const deleteCategoryById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await categoryServices.deleteSingleCategory(id);
  res.status(200).json({
    message: "Category deleted successfully",
    data: result,
  });
};
const updateCategoryById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const category = req.body;
  const result = await categoryServices.updateCategory(id, category);
  res.status(200).json({
    message: "Category updated successfully",
    data: result,
  });
};

export const categoryControllers = {
  createCategory,
  getCategories,
  getCategoryById,
  deleteCategoryById,
  updateCategoryById,
};
