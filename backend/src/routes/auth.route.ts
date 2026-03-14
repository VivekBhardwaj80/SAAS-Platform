import { Router } from "express";
import { login, logout, signup } from "../controllers/auth.controller.js";
import { loginLimiter } from "../middleware/rateLimiter.js";

const authRouter = Router();
authRouter.post("/signup", signup);
authRouter.post("/login", loginLimiter, login);
authRouter.get("/logout", logout);
// authRouter.post("/reset-password",);

export default authRouter;
