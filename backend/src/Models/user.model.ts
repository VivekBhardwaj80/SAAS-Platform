import { Schema, model } from "mongoose";
import userInterface from "../interfaces/user.interface.js";

const userSchema = new Schema<userInterface>(
  {
    name: { type: String, trim: true, required: true },
    email: { type: String, trim: true, required: true },
    password: { type: String, trim: true, required: true },
    resetPasswordToken: { type: String, trim: true },
    resetPasswordExpires: { type: Date },
  },
  { timestamps: true },
);

const Auth = model<userInterface>("Auth", userSchema);
export default Auth;
