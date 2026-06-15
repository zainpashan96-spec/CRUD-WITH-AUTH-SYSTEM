import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ForgotPassword = () => {
  const [user, setUser] = useState({
    email: "",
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

  const forgotPasswordFunc = async () => {
    try {
      await axios.post("http://localhost:8000/api/auth/forgot-password", user);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await forgotPasswordFunc();
    navigate("/resetPassword");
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
            <p className="p tracking-[2px] mb-7">PASSWORD RESET</p>
            <h2 className="h2">Forgot your password?</h2>
            <p className="text-[14px] leading-[6px] font-normal font-inter text-primary mb-[32px]">
              Enter your email and we'll send a secure reset link.
            </p>
          </div>
        </div>
        {/* --- */}
        <form action="" onSubmit={handleSubmit}>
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
          <button type="submit" className="btn-primary w-full">
            SEND RESET LINK
          </button>
        </form>
        <div className="flex self-center mt-[32px]">
          <Link
            to="/"
            className="text-[16px] font-DM font-medium leading-[6px] underline text-s1"
          >
            Back to sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
