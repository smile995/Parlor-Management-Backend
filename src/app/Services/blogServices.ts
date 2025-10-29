import { IBlog, IComment } from "../Interfaces/blog.interface";
import { BlogModel } from "../SchemaModels/blog.model";
import { categoryModel } from "../SchemaModels/category.model";

const createBlog = async (blog: IBlog) => {
  try {
    const result = await BlogModel.create(blog);
    return result;
  } catch (error) {
    throw error;
  }
};

const getAllBlogs = async () => {
  try {
    const result = await BlogModel.find({ isDeleted: false });
    return result;
  } catch (error) {
    throw error;
  }
};

const getSingleBlog = async (slug: String) => {
  try {
    const result = await BlogModel.findOne({ slug });
    if (!result) {
      throw new Error("Blog not found");
    }
    await BlogModel.updateOne({ slug }, { $inc: { views: 1 } });
    return result;
  } catch (error) {
    throw error;
  }
};

const deleteSingleBlog = async (id: String) => {
  try {
    const isExist = await BlogModel.findById(id);
    if (!isExist) {
      throw new Error("Blog not found");
    } else {
      const result = await BlogModel.findByIdAndUpdate(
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

const updateBlog = async (id: String, blog: Partial<IBlog>) => {
  try {
    const isExist = await categoryModel.findById(id);
    if (!isExist) {
      throw new Error("Category not found");
    } else {
      const result = await categoryModel.findByIdAndUpdate(
        id,
        { $set: blog },
        { new: true }
      );
      return result;
    }
  } catch (error) {
    throw error;
  }
};
const addComment = async (id: string, newComment: IComment) => {
  try {
    const isExist = await BlogModel.findById(id);
    if (!isExist) {
      throw new Error("Blog not found");
    }
    const updatedComment = await BlogModel.findByIdAndUpdate(id, {
      $push: { comments: newComment },
    });
    return updatedComment;
  } catch (error) {
    throw error;
  }
};

const increaseLike = async (id: string) => {
  try {
    const isExist = await BlogModel.findById(id);
    if (!isExist) {
      throw new Error("Blog not found.");
    }
    const result = await BlogModel.findByIdAndUpdate(id, {
      $inc: { likes: 1 },
    });
    return result;
  } catch (error) {
    throw error;
  }
};

const removeLike = async (blogId: string) => {
  try {
    const blog = await BlogModel.findById(blogId);
    if (!blog) {
      throw new Error("Blog not found");
    }

    // Ensure likes never go below zero
    if (blog.likes > 0) {
      const result = await BlogModel.findByIdAndUpdate(
        blogId,
        { $inc: { likes: -1 } },
        { new: true }
      );
      return result;
    } else {
      return blog; // No change
    }
  } catch (error) {
    throw error;
  }
};

export const blogServices = {
  addComment,
  createBlog,
  getAllBlogs,
  getSingleBlog,
  deleteSingleBlog,
  updateBlog,
  increaseLike,
  removeLike
};
