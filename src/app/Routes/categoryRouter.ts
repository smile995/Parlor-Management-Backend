import { Router } from "express";
import { categoryControllers } from "../Contollers/categoryController";

const router = Router();
//mainUrl/api/category/commingHere

router.post("/create", categoryControllers.createCategory);
router.get("/", categoryControllers.getCategories);
router.get("/:id", categoryControllers.getCategoryById);
router.put("/:id", categoryControllers.updateCategoryById);
router.patch("/:id", categoryControllers.deleteCategoryById);


export const categoryRouter = router;