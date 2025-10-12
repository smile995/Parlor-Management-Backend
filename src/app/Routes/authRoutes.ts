import { Router } from "express";
import { userController } from "../Contollers/userController";

const router = Router();

//mainUrl/api/auth/commingHere

// Route: POST /auth/signup
// Description: Create a new user and send access token + refresh token
// router.post("/register", upload.single("profileImage"), authControllers.createUser);

// Route: POST /auth/login
// Description: Login an existing user and send access token + refresh token
// router.post("/login", authControllers.loginUser);
// router.get("/create", (req, res) => {
//   res.send("user created SUCCESSFULLY");
// });
router.get("/create", userController.createUser);

export const authRoutes = router;
