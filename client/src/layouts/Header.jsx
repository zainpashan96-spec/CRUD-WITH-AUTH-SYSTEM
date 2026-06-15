import React from "react";
import { useState } from "react";
import { logoutFunc, logoutAllFunc } from "../api/authApi.jsx";

const Header = () => {
  const [showInfo, setShowInfo] = useState(false);
  return (
    <header className="fixed top-0 left-0 bg-p2 w-full z-100">
      <div className="container py-4 px-6 flex justify-between">
        {/* --- */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="empty-box" />
            <p className="p-primary">VAULTLINE</p>
          </div>
          <span className="text-[18px] text-primary mx-2">|</span>
          <p>User Management</p>
        </div>
        {/* --- */}
        <div
          onClick={() => setShowInfo(true)}
          className="relative hover:border hover:border-border-p1 py-2 px-4 text-[12px] text-primary"
        >
          zainpashan@email.com
          {showInfo && (
            <div className="absolute top-[45px] left-0 z-50 bg-p2 p-4 border border-border-p1 flex flex-col items-start">
              <div className="text-[12px] text-primary">
                zainpashan@email.com
              </div>
              <button
                type="button"
                className="text-[12px] text-primary mt-3"
                onClick={() => logoutFunc()}
              >
                Sign out
              </button>
              <button
                type="button"
                className="text-[12px] text-primary mt-1"
                onClick={() => logoutAllFunc()}
              >
                Sign out all devices
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
