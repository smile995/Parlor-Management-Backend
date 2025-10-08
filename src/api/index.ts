import type { Application } from "express"
import { authRoutes } from "../app/Routes/userRoutes.js"
// import { authRoutes } from "../app/Routes/userRoutes"


const moduleRoutes = [
  {
    path: "/api/v1/auth",
    route: authRoutes,
  }
  

]

export const initialRoute = (app: Application) => {
  moduleRoutes.forEach((route) => app.use(route.path, route.route))
}