// import { config } from "dotenv";
import mongoose from "mongoose";
import app from "./app";
import { config } from "./app/config";


async function server() {
  try {
    await mongoose.connect(config.DB_URL as string);
    app.listen(config.PORT, () => {
      console.log(`Jerin Parlour app listening on port ${config.PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
}
server(); 
