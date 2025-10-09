import { Router } from "express";

const router = Router();

//mainUrl/api/auth/commingHere

// Route: POST /auth/signup
// Description: Create a new user and send access token + refresh token
// router.post("/register", upload.single("profileImage"), authControllers.createUser);

// Route: POST /auth/login
// Description: Login an existing user and send access token + refresh token
// router.post("/login", authControllers.loginUser);
router.get("/test", (req, res) => {
  res.send("Auth route is working");
});


export const authRoutes = router;