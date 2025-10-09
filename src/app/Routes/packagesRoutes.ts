import { Router } from "express";

const router = Router(); //initialize router for category


//mainUrl/api/packages/commingHere



// Route: GET /category/test
// Description: Test route to check if category router is working
router.get("/create", (req, res) => {
  res.send("category route is working");
});


export const packageRouter = router;