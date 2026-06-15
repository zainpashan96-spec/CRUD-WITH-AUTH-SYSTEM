import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Signup = () => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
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

  const registerUser = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8000/api/auth/register",
        user,
      );
      toast.success(res.data.message, {
        duration: 3000,
        position: "top-right",
      });
      console.log(res);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await registerUser();
    navigate("/EmailVerif");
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
            <p className="p mb-5">GET STARTED</p>
            <h2 className="h2">Create account</h2>
          </div>
        </div>
        {/* --- */}
        <form action="" onSubmit={handleSubmit}>
          <div className="input-row">
            <label htmlFor="name" className="label">
              FULL NAME
            </label>
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleInputChange}
              id="name"
              placeholder="Jane Smith"
              className="input-field"
            />
          </div>
          <div className="input-row">
            <label htmlFor="email" className="label">
              EMAIL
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
              placeholder="Min. 8 characters"
              className="input-field"
            />
          </div>
          <div className="input-row">
            <label htmlFor="confirmPassword" className="label">
              CONFIRM PASSWORD
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={user.confirmPassword}
              onChange={handleInputChange}
              id="confirmPassword"
              placeholder="Repeat password"
              className="input-field"
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            CREATE ACCOUNT
          </button>
        </form>
        <div className="flex self-center items-center gap-2 mt-[32px]">
          <p className="p">Already registered?</p>
          <Link
            to="/"
            className="text-[16px] font-DM font-medium leading-[6px] underline text-s1"
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Signup;
