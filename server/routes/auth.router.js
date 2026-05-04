import express from "express";
import {
  LoginUser,
  RegisterUser,
  LogoutUser,
  Me,
} from "../controller/auth.controller.js";
import { protectedRoute } from "../middleware/auth.middleware.js";

const AuthRouter = express.Router();

AuthRouter.post("/login", LoginUser);
AuthRouter.post("/register", RegisterUser);
AuthRouter.post("/logout", LogoutUser);
AuthRouter.get("/me", protectedRoute, Me);

export default AuthRouter;
