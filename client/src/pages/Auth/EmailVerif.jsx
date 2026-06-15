import { RotateCcw } from "lucide-react";
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const EmailVerif = () => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const navigate = useNavigate();

  const verifyEmailFunc = async () => {
    try {
      const code = otp.join("");

      const res = await axios.post(
        "http://localhost:8000/api/auth/verify-otp",
        {
          otp: code,
        },
      );

      toast.success(res.data.message, {
        duration: 3000,
        position: "top-right",
      });
      navigate("/");
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const handleInputChange = (index, value) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await verifyEmailFunc();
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
            <div className="flex items-center justify-center bg-s1 w-12 h-12 mb-[24px]">
              <span className="text-p2">@</span>
            </div>
            <div>
              <p className="p tracking-[2px] mb-7">EMAIL VERIFICATION</p>
              <h2 className="h2">Check your email</h2>
              <p className="text-[14px] leading-relaxed font-normal font-inter text-primary mb-8 w-[384px]">
                We sent a 6-digit code to zainpashan96@gmail.com. Enter it below
                to verify your account.
              </p>
            </div>
          </div>
        </div>
        {/* --- */}
        <form
          className="flex gap-2 mb-[24px] w-[384px]"
          onSubmit={handleSubmit}
        >
          <div className="input-box">
            <input
              type="text"
              value={otp[0]}
              onChange={(e) => handleInputChange(0, e.target.value)}
              inputMode="numeric"
              maxLength="1"
              className="input-field-second"
            />
          </div>
          <div className="input-box">
            <input
              type="text"
              value={otp[1]}
              onChange={(e) => handleInputChange(1, e.target.value)}
              inputMode="numeric"
              maxLength="1"
              className="input-field-second"
            />
          </div>
          <div className="input-box">
            <input
              type="text"
              value={otp[2]}
              onChange={(e) => handleInputChange(2, e.target.value)}
              inputMode="numeric"
              maxLength="1"
              className="input-field-second"
            />
          </div>
          <div className="input-box">
            <input
              type="text"
              value={otp[3]}
              onChange={(e) => handleInputChange(3, e.target.value)}
              inputMode="numeric"
              maxLength="1"
              className="input-field-second"
            />
          </div>
          <div className="input-box">
            <input
              type="text"
              value={otp[4]}
              onChange={(e) => handleInputChange(4, e.target.value)}
              inputMode="numeric"
              maxLength="1"
              className="input-field-second"
            />
          </div>
          <div className="input-box">
            <input
              type="text"
              value={otp[5]}
              onChange={(e) => handleInputChange(5, e.target.value)}
              inputMode="numeric"
              maxLength="1"
              className="input-field-second"
            />
          </div>
          <button type="submit" className="btn-primary mb-[16px] w-full">
            VERIFY EMAIL
          </button>
        </form>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <RotateCcw size={12} />
            <p>Resend code</p>
          </div>
          <Link to="/">Use a different email</Link>
        </div>
        {/* --- */}
        <div className="input-field mt-[32px]">
          <p>Demo code: 123456</p>
        </div>
      </div>
    </div>
  );
};

export default EmailVerif;
