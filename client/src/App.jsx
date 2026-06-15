import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import BasicTable from "./pages/BasicTable.jsx";
import Signup from "./pages/Auth/Signup.jsx";
import Login from "./pages/Auth/Login.jsx";
import ResetPassword from "./pages/Auth/ResetPassword.jsx";
import ForgotPassword from "./pages/Auth/ForgotPassword.jsx";
import EmailVerif from "./pages/Auth/EmailVerif.jsx";
import PasswordUpdated from "./pages/Auth/PasswordUpdated.jsx";
import MainLayout from "./layouts/MainLayout.jsx";
import CreateUser from "./components/CreateUser.jsx";
import UpdateUser from "./components/UpdateUser.jsx";
import ProtectedRoute from "./routes/ProtectedRoute.jsx";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          path: "/",
          element: <Login />,
        },
        {
          element: <ProtectedRoute />,
          children: [
            {
              path: "/basicTable",
              element: <BasicTable />,
            },
          ],
        },
        {
          path: "/signup",
          element: <Signup />,
        },
        {
          path: "/forgotPassword",
          element: <ForgotPassword />,
        },
        {
          path: "/resetPassword",
          element: <ResetPassword />,
        },
        {
          path: "/passwordUpdated",
          element: <PasswordUpdated />,
        },
        {
          path: "/emailVerif",
          element: <EmailVerif />,
        },
        {
          path: "/createUser",
          element: <CreateUser />,
        },
        {
          path: "/updateUser",
          element: <UpdateUser />,
        },
      ],
    },
  ]);
  return (
    <main>
      <RouterProvider router={router} />
    </main>
  );
};

export default App;
