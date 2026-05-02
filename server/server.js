import express from "express";
import AuthRouter from "./routes/auth.router.js";

import "dotenv/config";
import connectDB from "./configs/database.js";

const app = express();
const port = process.env.PORT || 5000;

await connectDB();

app.use(express.json());

app.use("/api/auth", AuthRouter);

app.listen(port, () => {
  console.log("Server is running on port 5000");
});
