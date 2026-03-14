import { useState } from "react";
import aiLogin from "../../assets/aiLogin.jpg";
import api from "../../services/axios";
import { endPoints } from "../../services/api";
import toast from "react-hot-toast";
import axios from "axios";
import { Eye, EyeClosed } from "lucide-react";

type LoginFormType = "login" | "register";

const RegisterLogin = () => {
  const [role, setRole] = useState<string>("user");
  const [formType, setFormType] = useState<LoginFormType>("login");
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>();
  const [isShow, setIsShow] = useState<boolean>(false);

  // Handle form
  const handleForm = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    try {
      const endpoint =
        formType === "login" ? endPoints.login : endPoints.signup;
      const payload =
        formType === "login"
          ? { email, password }
          : { name: username, email, password };
      const { data } = await api.post(endpoint, payload);
      if (data.success) {
        toast.success(data.message);
        setUsername("");
        setEmail("");
        setPassword("");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message);
      } else if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Something went wrong");
      }
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* left */}
      <div className="hidden md:block md:w-1/2 bg-blue-900">
        <img src={aiLogin} alt="Left Side Image" />
      </div>
      {/* Right */}
      <div className=" min-h-screen w-full md:w-1/2 flex items-center justify-center bg-linear-to-br from-[#575fb9] via-[#2c234c] to-[#292059]">
        <div className="w-full max-w-sm p-8 rounded-2xl bg-white/10 backdrop-blur-xl shadow-2xl text-white">
          <h2 className="text-2xl font-bold text-center mb-1">Logo</h2>
          <p className="text-2xl font-bold text-center mb-5">
            AI Interview Platform.
          </p>
          <div className="flex w-full justify-between bg-gray-400 px-1 py-px mb-4 rounded-md">
            <label
              htmlFor="user"
              className={`px-14  py-1 rounded-lg cursor-pointer ${role === "user" ? "bg-gray-600 text-white " : "text-gray-200"}`}
            >
              <input
                type="radio"
                name="login"
                id="user"
                value="user"
                className="hidden"
                checked={role === "user"}
                onChange={() => setRole("user")}
              />
              User
            </label>
            {formType === "login" ? (
              <label
                htmlFor="admin"
                className={`px-14 py-1 rounded-lg cursor-pointer ${role === "admin" ? "bg-gray-600 text-white " : ""}`}
              >
                <input
                  type="radio"
                  name="login"
                  id="admin"
                  value="admin"
                  className="hidden"
                  checked={role === "admin"}
                  onChange={() => setRole("admin")}
                />
                Admin
              </label>
            ) : (
              <></>
            )}
          </div>
          {formType === "register" && role === "user" && (
            <label
              htmlFor="username"
              className="w-full flex border-b border-white/50 items-center mb-4 p-2 gap-2"
            >
              <input
                id="username"
                className="w-full bg-transparent outline-none"
                placeholder="Name"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </label>
          )}
          <label
            htmlFor="email"
            className="w-full flex border-b border-white/50 items-center mb-4 p-2 gap-2"
          >
            <input
              id="email"
              className="w-full bg-transparent outline-none"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <div className="w-full mb-6 border-b border-white/50 p-2 relative">
            <label
              htmlFor="password"
              className="flex items-center text-white gap-2"
            >
              <input
                id="password"
                type={isShow ? "text" : "password"}
                className="w-full  bg-transparent outline-none"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            <div className="absolute top-1/3 right-5 cursor-pointer ">
              {isShow ? (
                <span onClick={() => setIsShow(false)}>
                  {" "}
                  <Eye size={20} />{" "}
                </span>
              ) : (
                <span className="" onClick={() => setIsShow(true)}>
                  {" "}
                  <EyeClosed size={20} />{" "}
                </span>
              )}
            </div>
          </div>
          {formType === "login" ? (
            <button
              type="button"
              onClick={handleForm}
              className="w-full py-2 rounded-full bg-linear-to-r from-blue-400 to-blue-500 font-semibold cursor-pointer"
            >
              Login
            </button>
          ) : (
            <button
              type="button"
              onClick={handleForm}
              className="w-full py-2 rounded-full bg-linear-to-r from-blue-400 to-blue-500 font-semibold cursor-pointer"
            >
              Register
            </button>
          )}
          <div className="mt-3 ">
            {formType === "login" ? (
              <span
                className="text-blue-400 underline cursor-pointer"
                onClick={() => setFormType("register")}
              >
                Create an account ?
              </span>
            ) : (
              <span
                className="text-blue-400 underline cursor-pointer"
                onClick={() => setFormType("login")}
              >
                Already have an account ?
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterLogin;
