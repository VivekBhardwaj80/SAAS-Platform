import { Types } from "mongoose";
interface userInterface {
  _id?: Types.ObjectId;
  name?: string;
  email: string;
  password: string;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
}
export default userInterface;
