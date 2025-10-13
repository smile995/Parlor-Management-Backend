import { Router } from "express";
import { serviceControllers } from "../Contollers/serviceController";

const router = Router(); //initialize router for category
//mainUrl/api/services/commingHere

router.post("/create-services", serviceControllers.createService);
router.get("/", serviceControllers.getAllServives);
router.get("/:id", serviceControllers.getServivesById);
router.patch("/:id", serviceControllers.deleteServivesById);
router.put("/:id", serviceControllers.updateService);

export const servicesRoutes = router;
