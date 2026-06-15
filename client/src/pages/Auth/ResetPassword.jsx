import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ResetPassword = () => {
  const [user, setUser] = useState({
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

  const resetPasswordFunc = async () => {
    try {
      await axios.post("http://localhost:8000/api/auth/reset-password", user);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await resetPasswordFunc();
    navigate("/passwordUpdated");
  };

  return (
    <div className="container-main container">
      <div className="flex flex-col">
        {/* --- */}
        <div>
          <div className="flex items-center gap-2 mb-[32px]">
            <div className="empty-box" />
            <p className="p-primary">VAULTLINE</p>
          </div>
          {/* --- */}
          <div>
            <p className="p tracking-[2px] mb-7">SET NEW PASSWORD</p>
            <h2 className="h2">Reset password</h2>
            <p className="text-[14px] leading-[6px] font-normal font-inter text-primary mb-[32px]">
              Choose a strong password you haven't used before.
            </p>
          </div>
        </div>
        {/* --- */}
        <form action="" onSubmit={handleSubmit}>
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
              placeholder="Create a strong password"
              className="input-field"
            />
          </div>
          <div className="input-row">
            <label htmlFor="password" className="label">
              CONFIRM PASSWORD
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={user.confirmPassword}
              onChange={handleInputChange}
              id="confirmPassword"
              placeholder="Repeat your password"
              className="input-field"
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            RESET PASSWORD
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

export default ResetPassword;
