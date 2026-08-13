import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div>
      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 30px",
          marginBottom: "25px",

          // Glass Effect
          background: "rgba(255, 255, 255, 0.12)",
          backdropFilter: "blur(15px)",
          WebkitBackdropFilter: "blur(15px)",

          border: "1px solid rgba(255, 255, 255, 0.25)",
          borderRadius: "16px",

          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.25)",
        }}
      >
        {/* Logo / Title */}
        <h2
          style={{
            margin: 0,
            color: "#ffffff",
            fontSize: "24px",
            fontWeight: "700",
            letterSpacing: "0.5px",
            textShadow: "0 2px 8px rgba(0, 0, 0, 0.5)",
          }}
        >
          Employee Management System
        </h2>

        {/* Navigation Buttons */}
        <div
          style={{
            display: "flex",
            gap: "14px",
          }}
        >
          <NavLink
            to="viewall"
            style={{
              textDecoration: "none",
            }}
          >
            <button
              style={{
                padding: "11px 18px",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                borderRadius: "10px",

                color: "#ffffff",
                fontSize: "14px",
                fontWeight: "600",

                cursor: "pointer",

                background: "rgba(255, 255, 255, 0.16)",
                backdropFilter: "blur(10px)",

                boxShadow: "0 5px 15px rgba(0, 0, 0, 0.2)",

                transition: "all 0.25s ease",
              }}
            >
              View All Employees
            </button>
          </NavLink>

          <NavLink
            to="create-emp"
            style={{
              textDecoration: "none",
            }}
          >
            <button
              style={{
                padding: "11px 18px",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                borderRadius: "10px",

                color: "#ffffff",
                fontSize: "14px",
                fontWeight: "600",

                cursor: "pointer",

                background: "rgba(255, 255, 255, 0.16)",
                backdropFilter: "blur(10px)",

                boxShadow: "0 5px 15px rgba(0, 0, 0, 0.2)",

                transition: "all 0.25s ease",
              }}
            >
              Create Employee
            </button>
          </NavLink>
        </div>
      </nav>

      {/* Content Divider */}
      <hr
        style={{
          border: "none",
          height: "1px",
          background: "rgba(255, 255, 255, 0.25)",
          marginBottom: "25px",
        }}
      />

      {/* Child Pages */}
      <Outlet />
    </div>
  );
};

export default Dashboard;