import { Router } from "express";
import { authRoutes } from "../app/Routes/authRoutes";
import { categoryRouter } from "../app/Routes/categoryRouter";
import { servicesRoutes } from "../app/Routes/servicesRoutes";
import { packageRouter } from "../app/Routes/packagesRoutes";
import { bookingRoutes } from "../app/Routes/bookingRoutes";
import { teammateRoutes } from "../app/Routes/teammateRoutes";
import { reviewRoutes } from "../app/Routes/reviewRoutes";
import { blogRouter } from "../app/Routes/blogRoutes";

export const router = Router(); // main router which will be used in app.ts

const moduleRoutes = [
  {
    path: "/auth",
    route: authRoutes,
  },
  {
    path: "/categories",
    route: categoryRouter,
  },
  {
    path: "/services",
    route: servicesRoutes,
  },

  {
    path: "/packages",
    route: packageRouter,
  },
  {
    path: "/blogs",
    route: blogRouter,
  },

  {
    path: "/bookings",
    route: bookingRoutes,
  },
  {
    path: "/teammates",
    route: teammateRoutes,
  },
  {
    path: "/reviews",
    route: reviewRoutes,
  },
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));
