import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./style.css";

import App from "./App";
import BlogPage from "./pages/BlogPage";
import ProjectsPage from "./pages/ProjectsPage";

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/blog", element: <BlogPage /> },
  { path: "/projects", element: <ProjectsPage /> },
]);

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
