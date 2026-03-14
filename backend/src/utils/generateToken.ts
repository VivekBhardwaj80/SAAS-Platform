import jwt from "jsonwebtoken";
const generateToken = (id: string): string => {
  try {
    const token = jwt.sign({ id }, process.env.JWT_SECRET as string, {
      expiresIn: "7d",
    });
    return token;
  } catch (error:any) {
    console.log(`generate token error ${error.message}`)
    throw new Error("generate Token Error")
  }
};

export default generateToken