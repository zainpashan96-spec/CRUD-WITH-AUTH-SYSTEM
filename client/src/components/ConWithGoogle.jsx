import React from "react";
import { GoogleLogin } from "@react-oauth/google";
import axios from "axios";

const ConWithGoogle = () => {
  const googleLogin = async (credentialResponse) => {
    try {
      const credential = credentialResponse.credential;

      const res = await axios.post(
        "http://localhost:8000/api/auth/google",
        { credentials: credential },
        { withCredentials: true },
      );

      localStorage.setItem("accessToken", res.data.token);
    } catch (error) {
      console.log("Error:", error);
    }
  };
  return (
    <div className="my-5">
      <GoogleLogin onSuccess={googleLogin} />
    </div>
  );
};

export default ConWithGoogle;
