import React, { Suspense } from "react";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import checkAuth from "./auth";

// Lazy-load your components
const Login = React.lazy(() => import("./component/Login/Login.js"));
const Layout = React.lazy(() => import("./Layout/Layout.js"));
const ForgotPassword = React.lazy(() => import("./component/ForgotPassword/ForgotPassword.js"));

const token = checkAuth();

const router = createBrowserRouter([
  { path: "/login", element: <Login /> },
  { path: "/forgot-password", element: <ForgotPassword /> },
  { path: "/app/*", element: <Layout /> },
  { path: "*", element: <Navigate to={token ? "/app/overview" : "/login"} replace /> },
]);

const App = () => {
  return (
    <>
      <ToastContainer />
      <Suspense fallback={null}>
        <RouterProvider router={router} />
      </Suspense>
    </>
  );
};

export default App;
