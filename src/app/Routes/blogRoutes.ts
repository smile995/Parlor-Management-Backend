import { Router } from "express";
import { categoryControllers } from "../Contollers/categoryController";
import { blogControllers } from "../Contollers/blogController";

const router = Router();
//mainUrl/api/blogs/commingHere

router.post("/create", blogControllers.createblog);
router.get("/", blogControllers.getBlogs);
router.get("/:slug", blogControllers.getBlogBySlug);
router.patch("/:id", blogControllers.deleteBlogById);
router.patch("/:id", blogControllers.updateBlogById);
router.patch("/:id/like", blogControllers.increaseLike);
router.patch("/:id/unlike", blogControllers.removeLike);

export const blogRouter = router;
