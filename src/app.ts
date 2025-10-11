// const express = require('express')
import express, { Request, Response } from "express";
const app = express();
import cors from "cors";
import { router } from "./api";
// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: ["http://localhost:3000"],
    credentials: true,
  })
);

app.use("/api", router);

app.get("/", (req:Request, res:Response) => {
  res.send("Jerin parlour backend is running");
});

export default app;
