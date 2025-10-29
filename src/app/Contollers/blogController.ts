import { Request, Response } from "express";
import { categoryServices } from "../Services/categoryServices";
import { blogServices } from "../Services/blogServices";

const createblog = async (req: Request, res: Response) => {
  const blog = req.body;
  const result = await blogServices.createBlog(blog);
  res.status(200).json({
    message: "Blog created successfully",
    data: result,
  });
};

const getBlogs = async (req: Request, res: Response) => {
  const result = await blogServices.getAllBlogs();
  res.status(200).json({
    message: "Blogs are retrived successfully",
    data: result,
  });
};

const getBlogBySlug = async (req: Request, res: Response) => {
  const { slug } = req.params;
  const result = await blogServices.getSingleBlog(slug);
  res.status(200).json({
    message: "Blog retrived successfully",
    data: result,
  });
};

const deleteBlogById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await blogServices.deleteSingleBlog(id);
  res.status(200).json({
    message: "Blog deleted successfully",
    data: result,
  });
};

const updateBlogById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const blog = req.body;
  const result = await blogServices.updateBlog(id, blog);
  res.status(200).json({
    message: "Blog updated successfully",
    data: result,
  });
};

const addComment = async (req: Request, res: Response) => {
  const { id } = req.params;
  const comment = req.body;
  const result = await blogServices.addComment(id, comment);
  res.status(200).json({
    message: "Your opinion successfully created",
    data: result,
  });
};
const increaseLike = async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await blogServices.increaseLike(id);
  res.status(200).json({
    message: "Your Like added",
    data: result,
  });
};
const removeLike = async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await blogServices.removeLike(id);
  res.status(200).json({
    message: "Your Like removed",
    data: result,
  });
};
export const blogControllers = {
  createblog,
  getBlogs,
  getBlogBySlug,
  deleteBlogById,
  updateBlogById,
  addComment,
  increaseLike,
  removeLike
};
