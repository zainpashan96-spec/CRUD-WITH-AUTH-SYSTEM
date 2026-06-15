import { CircleCheckBig } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";

const PasswordUpdated = () => {
  return (
    <div className="container-main container">
      {/* --- */}
      <div>
        <div className="flex items-center gap-2 mb-[32px]">
          <div className="empty-box" />
          <p className="p-primary">VAULTLINE</p>
        </div>
        {/* --- */}
        <div className="w-[48px] h-[48px] mb-[24px] border border-green-500 rounded-[2px] flex items-center justify-center bg-green-50">
          <CircleCheckBig size={18} className="text-green-500" />
        </div>
        <div className="flex flex-col">
          <h2 className="h2">Password updated</h2>
          <p className="text-[14px] leading-relaxed font-normal font-inter text-primary mb-8 w-[384px]">
            Your password has been changed successfully. All other sessions have
            been signed out for security.
          </p>
          <Link to="/">
            <button type="button" className="btn-primary w-full">
              SIGN IN WITH NEW PASSWORD
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PasswordUpdated;
