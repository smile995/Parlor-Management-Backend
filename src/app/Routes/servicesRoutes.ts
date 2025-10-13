import { Router } from "express";
import { serviceControllers } from "../Contollers/serviceController";

const router = Router(); //initialize router for category
//mainUrl/api/services/commingHere
// Route: GET /category/test
// Description: Test route to check if category router is working
router.post("/create-services", serviceControllers.createService);
router.get("/", serviceControllers.getAllServives);
router.get("/:id", serviceControllers.getServivesById);

export const servicesRoutes = router;
