import { Request, Response } from "express";
import IResponse from "../interfaces/response.js";
import { validate } from "email-validator";
import Auth from "../Models/user.model.js";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken.js";

const signup = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, name } = req.body;
    if (!email || !name || !password) {
      res.status(400).json({
        success: false,
        message: "all field are required",
      } as IResponse);
      return;
    }
    if (!validate(email)) {
      res
        .status(400)
        .json({ success: false, message: "Invalid credentials" } as IResponse);
      return;
    }
    const checkUserAlreadyExist = await Auth.findOne({ email });
    if (checkUserAlreadyExist) {
      res.status(400).json({
        success: false,
        message: "User ALready Exist please Login",
      } as IResponse);
      return;
    }

    if (password.length < 6) {
      res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      } as IResponse);
      return;
    }
    const hashPassword = await bcrypt.hash(password, 10);
    if (!hashPassword) {
      res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      } as IResponse);
      return;
    }
    const createUser = await Auth.create({
      email,
      name,
      password: hashPassword,
    });
    const token = generateToken(createUser._id.toString());
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res
      .status(201)
      .json({ success: true, message: "User Register" } as IResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "error",
      error: error.message,
    } as IResponse);
  }
};
const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      res.status(400).json({
        success: false,
        message: "all field are required",
      } as IResponse);
      return;
    }
    if (email) {
      if (!validate(email)) {
        res.status(400).json({
          success: false,
          message: "Invalid credentials",
        } as IResponse);
        return;
      }
    }
    const checkUserAlreadyExist = await Auth.findOne({ email });
    if (!checkUserAlreadyExist) {
      res.status(400).json({
        success: false,
        message: "User not Exist please register first",
      } as IResponse);
      return;
    }

    if (password.length < 6) {
      res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters",
      } as IResponse);
      return;
    }
    const checkHashPassword = await bcrypt.compare(
      password,
      checkUserAlreadyExist.password,
    );
    if (!checkHashPassword) {
      res.status(400).json({
        success: false,
        message: "Invalid credentials",
      } as IResponse);
      return;
    }
    const token = generateToken(checkUserAlreadyExist._id.toString());
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(201).json({
      success: true,
      message: `Welcome again ${checkUserAlreadyExist.name}`,
    } as IResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "error",
      error: error.message,
    } as IResponse);
  }
};

const logout = async (req: Request, res: Response): Promise<void> => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "none",
    });
    res
      .status(200)
      .json({ success: true, message: "Logged out successfully" } as IResponse);
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "error",
      error: error.message,
    } as IResponse);
  }
};

export { signup, login, logout };
