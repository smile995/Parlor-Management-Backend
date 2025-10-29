import { Router } from "express";
import { packageControllers } from "../Contollers/packageController";

const router = Router(); //initialize router for category

//mainUrl/api/packages/commingHere

router.post("/create", packageControllers.createPackages);
router.get("/", packageControllers.getAllPackages);
router.get("/:id", packageControllers.getPackagesById);
router.delete("/:id", packageControllers.deletePackagesById);
router.patch("/:id", packageControllers.updatePackages);

export const packageRouter = router;
