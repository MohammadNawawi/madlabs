import express from "express";
import {
  LoginUser,
  RegisterUser,
  LogoutUser,
  Me,
} from "../controller/auth.controller.js";

const AuthRouter = express.Router();

AuthRouter.post("/login", LoginUser);
AuthRouter.post("/register", RegisterUser);
AuthRouter.post("/logout", LogoutUser);
AuthRouter.get("/me", Me);

export default AuthRouter;
