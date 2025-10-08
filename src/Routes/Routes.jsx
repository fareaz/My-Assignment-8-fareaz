import React from "react";
import { createBrowserRouter } from "react-router";
import MainLayOut from "../Layout/MainLayOut";
import Home from "../Pages/Home/Home";
import Apps from "../Pages/Apps";
import Installation from "../Pages/Installation";

const Routes = createBrowserRouter([
  {
    path: "/",
    Component: MainLayOut,
    errorElement: <div>404 Not Found</div>,
    children: [
      {
        index: true,
        path: "/",
        Component: Home,
      },
      {
        path: "/apps",
        Component: Apps,
      },
      {
        path: "/installation",
        Component: Installation,
      },
    ],
  },
]);

export default Routes;
