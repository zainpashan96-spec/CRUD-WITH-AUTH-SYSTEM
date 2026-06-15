import axios from "axios";
import toast from "react-hot-toast";

export const logoutFunc = async () => {
  try {
    await axios.post(
      "http://localhost:8000/api/auth/logout",
      {},
      { withCredentials: true },
    );

    localStorage.removeItem("accessToken");
  } catch (error) {
    localStorage.removeItem("accessToken");
    console.log("Error:", error);
  }
};

export const logoutAllFunc = async () => {
  try {
    await axios.post(
      "http://localhost:8000/api/auth/logout-all",
      {},
      { withCredentials: true },
    );

    localStorage.removeItem("accessToken");
  } catch (error) {
    localStorage.removeItem("accessToken");
    console.log("Error:", error);
  }
};

export const refreshToken = async () => {
  try {
    const res = await axios.post(
      "http://localhost:8000/api/auth/refresh-token",
      {},
      { withCredentials: true },
    );

    localStorage.setItem("accessToken", res.data.token);

    return res.data.token;
  } catch (error) {
    console.log("Error:", error);
    localStorage.removeItem("accessToken");

    return null;
  }
};
