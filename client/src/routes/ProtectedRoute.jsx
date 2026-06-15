import React from "react";
import { Outlet, Navigate } from "react-router-dom";

const ProtectedRoute = () => {
  const token = localStorage.getItem("accessToken");
  return <div>{token ? <Outlet /> : <Navigate to="/" />}</div>;
};

export default ProtectedRoute;
