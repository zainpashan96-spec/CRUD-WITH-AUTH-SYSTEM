import React, { use, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import ConWithGoogle from "../../components/ConWithGoogle.jsx";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Login = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setUser((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  const loginUser = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8000/api/auth/login",
        user,
      );

      console.log("Res:", res);
      console.log("Res.data:", res.data);

      localStorage.setItem("accessToken", res.data.token);

      toast.success(res.data.message, {
        duration: 3000,
        position: "top-right",
      });
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await loginUser();
    navigate("/basicTable");
  };

  return (
    <div className="container-main container">
      <div className="flex flex-col">
        {/* --- */}
        <div>
          <div className="flex items-center gap-2 mb-12">
            <div className="empty-box" />
            <p className="p-primary">VAULTLINE</p>
          </div>
          {/* --- */}
          <div>
            <p className="p tracking-[2px] mb-5">WELCOME BACK</p>
            <h2 className="h2">Sign in</h2>
          </div>
        </div>
        <ConWithGoogle />
        <div className="flex items-center gap-3 mb-3 w-full">
          <div className="h-[1px] flex flex-1 bg-border-p1" />
          <span className="text-primary text-[12px]">or</span>
          <div className="h-[1px] flex flex-1 bg-border-p1" />
        </div>
        {/* --- */}
        <form action="" onSubmit={handleSubmit}>
          <div className="input-row">
            <label htmlFor="email" className="label">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleInputChange}
              id="email"
              placeholder="you@company.com"
              className="input-field"
            />
          </div>
          <div className="input-row">
            <label htmlFor="password" className="label">
              PASSWORD
            </label>
            <input
              type="password"
              name="password"
              value={user.password}
              onChange={handleInputChange}
              id="password"
              placeholder="........"
              className="input-field"
            />
            <Link to="/forgotPassword" className="flex self-end mb-[16px] p">
              Forgot password?
            </Link>
          </div>
          <button type="submit" className="btn-primary w-full">
            SIGN IN
          </button>
        </form>
        {/* --- */}
        <div className="flex self-center items-center gap-2 mt-[32px]">
          <p className="p">No account?</p>
          <Link
            to="/signup"
            className="text-[16px] font-DM font-medium leading-[6px] underline text-s1"
          >
            Create one
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
