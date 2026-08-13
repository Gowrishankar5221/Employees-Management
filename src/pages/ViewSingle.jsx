import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";

const ViewSingle = () => {
  let [employees, setEmployees] = useState({
    id: "",
    ename: "",
    email: "",
    designation: "",
  });

  let [loading, setLoading] = useState(true);
  let [error, setError] = useState("");

  let { id } = useParams();

  useEffect(() => {
    let getData = async () => {
      try {
        let { data } = await axios.get(
          `http://localhost:4000/employees/${id}`
        );

        setEmployees(data);
      } catch (err) {
        setError("Employee details could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, [id]);

  if (loading) {
    return (
      <div
        style={{
          minHeight: "60vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#ffffff",
          fontSize: "18px",
        }}
      >
        Loading Employee Details...
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          minHeight: "60vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          color: "#ffffff",
        }}
      >
        <h2>{error}</h2>

        <NavLink to="/viewall" style={{ textDecoration: "none" }}>
          <button
            style={{
              marginTop: "15px",
              padding: "11px 18px",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              borderRadius: "10px",
              color: "#ffffff",
              fontWeight: "600",
              cursor: "pointer",
              background:
                "linear-gradient(135deg, rgba(15, 118, 110, 0.9), rgba(2, 132, 199, 0.9))",
              boxShadow: "0 6px 15px rgba(0, 0, 0, 0.25)",
            }}
          >
            Back to Employees
          </button>
        </NavLink>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "65vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "30px 15px",
      }}
    >
      {/* Main Card */}
      <div
        style={{
          width: "100%",
          maxWidth: "650px",
          padding: "32px",
          border: "1px solid rgba(255, 255, 255, 0.25)",
          borderRadius: "20px",

          background: "rgba(255, 255, 255, 0.12)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",

          boxShadow: "0 15px 40px rgba(0, 0, 0, 0.3)",
          boxSizing: "border-box",
        }}
      >
        {/* Heading */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "28px",
          }}
        >
          <h2
            style={{
              margin: 0,
              color: "#ffffff",
              fontSize: "28px",
              letterSpacing: "1px",
              textShadow: "0 2px 8px rgba(0, 0, 0, 0.5)",
            }}
          >
            Employee Information
          </h2>

          <p
            style={{
              marginTop: "8px",
              color: "rgba(255, 255, 255, 0.7)",
              fontSize: "14px",
            }}
          >
            Complete employee details
          </p>
        </div>

        {/* Employee Details */}
        <div
          style={{
            padding: "22px",
            borderRadius: "15px",
            border: "1px solid rgba(255, 255, 255, 0.18)",
            background: "rgba(255, 255, 255, 0.08)",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
          }}
        >
          {/* ID */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "14px 5px",
              borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
            }}
          >
            <span
              style={{
                color: "rgba(255, 255, 255, 0.65)",
                fontWeight: "600",
              }}
            >
              Employee ID
            </span>

            <span
              style={{
                color: "#ffffff",
                fontWeight: "700",
              }}
            >
              {employees.id}
            </span>
          </div>

          {/* Name */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "14px 5px",
              borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
            }}
          >
            <span
              style={{
                color: "rgba(255, 255, 255, 0.65)",
                fontWeight: "600",
              }}
            >
              Employee Name
            </span>

            <span
              style={{
                color: "#ffffff",
                fontWeight: "700",
              }}
            >
              {employees.ename}
            </span>
          </div>

          {/* Email */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "14px 5px",
              borderBottom: "1px solid rgba(255, 255, 255, 0.15)",
            }}
          >
            <span
              style={{
                color: "rgba(255, 255, 255, 0.65)",
                fontWeight: "600",
              }}
            >
              Email
            </span>

            <span
              style={{
                color: "#ffffff",
                fontWeight: "700",
              }}
            >
              {employees.email}
            </span>
          </div>

          {/* Designation */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "14px 5px",
            }}
          >
            <span
              style={{
                color: "rgba(255, 255, 255, 0.65)",
                fontWeight: "600",
              }}
            >
              Designation
            </span>

            <span
              style={{
                color: "#ffffff",
                fontWeight: "700",
              }}
            >
              {employees.designation}
            </span>
          </div>
        </div>

        {/* Back Button */}
        <div
          style={{
            textAlign: "center",
            marginTop: "28px",
          }}
        >
          <NavLink to="/viewall" style={{ textDecoration: "none" }}>
            <button
              style={{
                padding: "12px 22px",
                border: "1px solid rgba(255, 255, 255, 0.25)",
                borderRadius: "10px",
                color: "#ffffff",
                fontWeight: "700",
                cursor: "pointer",

                background:
                  "linear-gradient(135deg, rgba(15, 118, 110, 0.9), rgba(2, 132, 199, 0.9))",

                boxShadow: "0 7px 18px rgba(0, 0, 0, 0.25)",
              }}
            >
              ← View All Employees
            </button>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default ViewSingle;