import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import ViewAll from "./pages/ViewAll";
import CreateEmp from "./pages/CreateEmp";
import ViewSingle from "./pages/ViewSingle";
import Update from "./pages/Update";

const App = () => {
  let routes = createBrowserRouter([
    {
      path: "/",
      element: <Dashboard />,
      children: [
        { path: "viewall", element: <ViewAll /> },
        { path: "view-single-emp/:id", element: <ViewSingle /> },
        { path: "update/:id", element: <Update /> },
        { path: "create-emp", element: <CreateEmp /> },
      ],
    },
  ]);

  return (
    <div
      style={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Image */}
      <div
        style={{
          position: "fixed",
          inset: "-15px",
          backgroundImage:
            "url('../image/240_F_2111405758_38JLTPG5yV0vo3wHi2BoSDCiKCGdSfHK.jpg')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(5px)",
          transform: "scale(1.05)",
          zIndex: 0,
        }}
      />

      {/* Dark Overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0, 0, 0, 0.45)",
          zIndex: 1,
        }}
      />

      {/* Application Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          minHeight: "100vh",
          padding: "30px",
          boxSizing: "border-box",
        }}
      >
        <RouterProvider router={routes} />
      </div>
    </div>
  );
};

export default App;