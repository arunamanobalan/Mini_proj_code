import React from "react";
import "./App.css";
import {
  RouterProvider,
  createBrowserRouter,
  Navigate,
  Outlet,
} from "react-router-dom";

import Login from "./Component/Login";
import Navbar from "./Component/Navbar";
import Footer from "./Component/Footer";

import Home from "./Pages/Home";
import NotFound from "./Pages/NotFound";
import ViewArticels from "./Pages/ViewArticels";
import WriteArticels from "./Pages/WriteArticels";
import Details from "./Pages/Details";
import Design from "./Pages/Design";
import Drafts from "./Pages/Drafts";

function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-grow">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  return isLoggedIn ? children : <Navigate to="/login" />;
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/app",
    element: (
      <ProtectedRoute>
        <Layout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <Home /> },

      { path: "view", element: <ViewArticels /> },
      { path: "write", element: <WriteArticels /> },
      { path: "design", element: <Design /> },
      { path: "details/:index", element: <Details /> },
      { path: "drafts", element: <Drafts /> },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;